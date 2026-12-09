#!/usr/bin/env python3
"""Weihnachtstasse als ENTWURF in den Etsy-Shop stellen (Etsy Open API v3).

Voraussetzungen:
  - Umgebungsvariable ETSY_API_KEY = "keystring:shared_secret" (App goodie4you-automation)
  - KEIN Netzwerk-Secret für openapi.etsy.com (der Proxy entfernt sonst den eigenen Authorization-Header)
  - Callback-URL der App: https://localhost/etsy-callback

Ablauf:
  python3 etsy_draft.py auth-url          -> Link öffnen, „Zulassen“, code=… aus der Adresszeile kopieren
  python3 etsy_draft.py exchange CODE     -> Token holen (wird in ~/.g4y_etsy_token.json gespeichert, nicht im Repo)
  python3 etsy_draft.py info              -> Shop, Versandprofile, Bearbeitungsprofile, Produktionspartner anzeigen
  python3 etsy_draft.py create            -> Entwurf anlegen (Texte, Preis, Personalisierung, Varianten, 15 Bilder)
Veröffentlichen macht der Shop-Inhaber selbst im Shop-Manager.
"""
import base64, hashlib, json, mimetypes, os, re, secrets, sys, time, urllib.parse, urllib.request, uuid

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
CLIENT_ID = 'qg80ogbuc3ijrlge27hu68bx'; REDIRECT = 'https://localhost/etsy-callback'
SCOPES = 'listings_r listings_w shops_r shops_w profile_r'
TOK = os.path.expanduser('~/.g4y_etsy_token.json'); PKCE = os.path.expanduser('~/.g4y_etsy_pkce.json')
API = 'https://openapi.etsy.com/v3/application'

PRICE = 12.90; SHIPPING_DE = 4.99; PROC_MIN, PROC_MAX = 3, 4
DESIGNS = ['Wunschtext mit Herz', 'Winterwald', 'Plätzchenzeit', 'Rentier']

def save(p, d): open(p, 'w').write(json.dumps(d)); os.chmod(p, 0o600)

def http(method, url, data=None, headers=None, form=False, raw=None):
    h = dict(headers or {})
    body = None
    if raw is not None: body = raw
    elif data is not None:
        if form: body = urllib.parse.urlencode(data, doseq=True).encode(); h['Content-Type'] = 'application/x-www-form-urlencoded'
        else: body = json.dumps(data).encode(); h['Content-Type'] = 'application/json'
    req = urllib.request.Request(url, data=body, method=method, headers=h)
    try:
        with urllib.request.urlopen(req) as r: t = r.read().decode(); return r.status, (json.loads(t) if t else {})
    except urllib.error.HTTPError as e:
        t = e.read().decode(); 
        try: return e.code, json.loads(t)
        except Exception: return e.code, {'error': t[:500]}

def token():
    d = json.load(open(TOK))
    if time.time() > d['_exp'] - 120:
        s, n = http('POST', 'https://api.etsy.com/v3/public/oauth/token', {'grant_type': 'refresh_token', 'client_id': CLIENT_ID, 'refresh_token': d['refresh_token']}, form=True)
        if s != 200: sys.exit(f'Token-Refresh fehlgeschlagen: {n}')
        n['_exp'] = time.time() + n['expires_in']; save(TOK, n); d = n
    return d['access_token']

def etsy(method, path, data=None, form=True, raw=None, ctype=None):
    key = os.environ.get('ETSY_API_KEY') or sys.exit('ETSY_API_KEY fehlt')
    h = {'x-api-key': key, 'Authorization': 'Bearer ' + token()}
    if ctype: h['Content-Type'] = ctype
    s, r = http(method, API + path, data, h, form=form, raw=raw)
    if s >= 300: print(f'  ✗ {method} {path} -> {s} {r}')
    return s, r

def listing_texts():
    md = open(os.path.join(ROOT, 'LISTING.md'), encoding='utf-8').read()
    blocks = re.findall(r'```\n(.*?)\n```', md, re.S)
    title, tags, pers, desc = blocks[0].strip(), blocks[1].strip(), blocks[2].strip(), blocks[3].strip()
    return title, [t.strip() for t in tags.split(',')], pers, desc

def alt_texts():
    md = open(os.path.join(ROOT, 'ETSY_EINSTELLEN.md'), encoding='utf-8').read()
    return re.findall(r'^\| \d+ \| `([^`]+)` \| (.+?) \|$', md, re.M)

def cmd_auth_url():
    v = base64.urlsafe_b64encode(secrets.token_bytes(48)).rstrip(b'=').decode()
    c = base64.urlsafe_b64encode(hashlib.sha256(v.encode()).digest()).rstrip(b'=').decode()
    st = secrets.token_urlsafe(12); save(PKCE, {'v': v, 'state': st})
    print('https://www.etsy.com/oauth/connect?' + urllib.parse.urlencode({'response_type': 'code', 'redirect_uri': REDIRECT, 'scope': SCOPES,
          'client_id': CLIENT_ID, 'state': st, 'code_challenge': c, 'code_challenge_method': 'S256'}))

def cmd_exchange(code):
    p = json.load(open(PKCE))
    s, d = http('POST', 'https://api.etsy.com/v3/public/oauth/token', {'grant_type': 'authorization_code', 'client_id': CLIENT_ID,
                'redirect_uri': REDIRECT, 'code': code, 'code_verifier': p['v']}, form=True)
    if s != 200: sys.exit(f'Fehler: {d}')
    d['_exp'] = time.time() + d['expires_in']; save(TOK, d); print('Token gespeichert.')

def shop_id():
    s, me = etsy('GET', '/users/me'); return me['shop_id']

def cmd_info():
    sid = shop_id(); print('shop_id', sid)
    for p in ['/shops/%s/shipping-profiles', '/shops/%s/readiness-state-definitions', '/shops/%s/production-partners', '/shops/%s/policies/return']:
        s, r = etsy('GET', p % sid); print(p, json.dumps(r, ensure_ascii=False)[:1500])

def find_taxonomy():
    s, r = etsy('GET', '/seller-taxonomy/nodes')
    best = None
    def walk(nodes, path):
        nonlocal best
        for n in nodes:
            pth = path + [n['name']]
            if n['name'].lower() in ('mugs', 'tassen', 'tassen & becher') and best is None: best = (n['id'], ' > '.join(pth))
            walk(n.get('children', []), pth)
    walk(r.get('results', []), []); return best

def ensure_shipping(sid):
    s, r = etsy('GET', f'/shops/{sid}/shipping-profiles')
    for p in r.get('results', []):
        de = [d for d in p.get('shipping_profile_destinations', []) if d.get('destination_country_iso') == 'DE']
        if de and abs(de[0]['primary_cost']['amount'] / de[0]['primary_cost']['divisor'] - SHIPPING_DE) < 0.01:
            print('  Versandprofil vorhanden:', p['title']); return p['shipping_profile_id']
    s, p = etsy('POST', f'/shops/{sid}/shipping-profiles', {'title': 'Tasse Deutschland 4,99 €', 'origin_country_iso': 'DE', 'primary_cost': SHIPPING_DE,
               'secondary_cost': SHIPPING_DE, 'destination_country_iso': 'DE', 'min_processing_time': PROC_MIN, 'max_processing_time': PROC_MAX,
               'processing_time_unit': 'business_days', 'origin_postal_code': '90455', 'min_delivery_days': 1, 'max_delivery_days': 3})
    print('  Versandprofil angelegt:', p.get('shipping_profile_id')); return p.get('shipping_profile_id')

def ensure_readiness(sid):
    s, r = etsy('GET', f'/shops/{sid}/readiness-state-definitions')
    if s >= 300: return None
    for d in r.get('results', []):
        if d.get('readiness_state') == 'made_to_order' and d.get('min_processing_days') == PROC_MIN and d.get('max_processing_days') == PROC_MAX:
            print('  Bearbeitungsprofil vorhanden:', d.get('processing_days_display_label')); return d['readiness_state_id']
    s, d = etsy('POST', f'/shops/{sid}/readiness-state-definitions', {'readiness_state': 'made_to_order', 'min_processing_time': PROC_MIN,
               'max_processing_time': PROC_MAX, 'processing_time_unit': 'days'})
    print('  Bearbeitungsprofil angelegt:', d.get('readiness_state_id'), d.get('processing_days_display_label')); return d.get('readiness_state_id')

def cmd_create():
    sid = shop_id(); title, tags, pers, desc = listing_texts()
    tax = find_taxonomy(); print('Kategorie:', tax)
    ship = ensure_shipping(sid); ready = ensure_readiness(sid)
    s, pp = etsy('GET', f'/shops/{sid}/production-partners'); partners = [p['production_partner_id'] for p in pp.get('results', []) if 'print' in p.get('partner_name', '').lower()]
    data = {'quantity': 999, 'title': title, 'description': desc, 'price': PRICE, 'who_made': 'i_did', 'when_made': 'made_to_order',
            'taxonomy_id': tax[0], 'shipping_profile_id': ship, 'tags': ','.join(tags), 'materials': 'Keramik,Steingut', 'is_supply': 'false',
            'type': 'physical', 'should_auto_renew': 'true'}  # Listen als Komma-Text: wiederholte Felder speichert Etsy nur einmal
    if ready: data['readiness_state_id'] = ready
    if partners: data['production_partner_ids'] = ','.join(map(str, partners))
    else: print('  ⚠ Kein Produktionspartner „Print-Labs“ im Shop gefunden – bitte im Shop-Manager anlegen und im Entwurf auswählen.')
    s, l = etsy('POST', f'/shops/{sid}/listings', data)
    if s >= 300: sys.exit('Entwurf konnte nicht angelegt werden.')
    lid = l['listing_id']; print('✓ Entwurf angelegt: listing_id', lid)
    # Personalisierung läuft seit 2025 über eigene Fragen (die alten is_personalizable-Felder ignoriert Etsy)
    q = [{'question_text': 'Dein Wunschtext', 'instructions': pers, 'question_type': 'text_input', 'required': True, 'max_allowed_characters': 60}]
    s, r = etsy('POST', f'/shops/{sid}/listings/{lid}/personalization', {'personalization_questions': q}, form=False)
    print('  Personalisierung:', 'ok' if s < 300 else 'Fehler')
    for rank, (fn, alt) in enumerate(alt_texts(), 1):
        f = os.path.join(ROOT, 'etsy-upload', fn); b = '----g4y' + uuid.uuid4().hex
        parts = [f'--{b}\r\nContent-Disposition: form-data; name="rank"\r\n\r\n{rank}\r\n', f'--{b}\r\nContent-Disposition: form-data; name="alt_text"\r\n\r\n{alt[:500]}\r\n']
        body = ''.join(parts).encode() + f'--{b}\r\nContent-Disposition: form-data; name="image"; filename="{fn}"\r\nContent-Type: image/jpeg\r\n\r\n'.encode() + open(f, 'rb').read() + f'\r\n--{b}--\r\n'.encode()
        s, r = etsy('POST', f'/shops/{sid}/listings/{lid}/images', raw=body, ctype=f'multipart/form-data; boundary={b}')
        print(f'  Bild {rank}:', 'ok' if s < 300 else 'Fehler'); time.sleep(0.3)
    products = [{'sku': f'G4Y-XMAS-MUG-{i+1}', 'property_values': [{'property_id': 513, 'property_name': 'Design', 'value_ids': [], 'values': [d]}],
                 'offerings': [dict({'price': PRICE, 'quantity': 999, 'is_enabled': True}, **({'readiness_state_id': ready} if ready else {}))]} for i, d in enumerate(DESIGNS)]
    s, r = etsy('PUT', f'/listings/{lid}/inventory', {'products': products, 'price_on_property': [], 'quantity_on_property': [], 'sku_on_property': [513]}, form=False)
    print('  Varianten Design:', 'ok' if s < 300 else 'Fehler')
    print(f'Fertig. Entwurf prüfen: https://www.etsy.com/your/shops/me/listing-editor/edit/{lid}')

if __name__ == '__main__':
    a = sys.argv[1:] or ['help']
    {'auth-url': cmd_auth_url, 'info': cmd_info, 'create': cmd_create}.get(a[0], lambda: print(__doc__))() if a[0] != 'exchange' else cmd_exchange(a[1])
