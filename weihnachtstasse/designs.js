// goodie4you Weihnachtstasse – Gravur-Designs (Print-Labs „Steingut Mug White“, Faserlaser)
// Gravurfläche vorne: 591 × 520 px bei 300 DPI (≈ 50 × 44 mm), PNG, einfarbig.
// designSVG(id, { name, year, ink, fontFaceCss }) -> SVG-String
//   ink: Druckdatei = Schwarz (= wird graviert), Mockup = Gravurfarbe
// Alle Motive sind eigene, schlichte Vektor-Zeichnungen (keine fremden Figuren/Marken).
// Mindest-Strichstärke ~6 px (≈ 0,5 mm), kleinste Schrift ~28 px (≈ 2,4 mm), damit die Gravur sauber wird.

(function (root) {
  const W = 591, H = 520, CX = W / 2;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function tree(x, base, h) {
    const w = h * 0.62, t = h / 3;
    let d = '';
    for (let i = 0; i < 3; i++) {
      const top = base - h + i * t * 0.78, bot = top + t * 1.35, ww = w * (0.55 + i * 0.25) / 2;
      d += `M${x} ${top} L${x + ww} ${bot} L${x - ww} ${bot} Z `;
    }
    return `<path d="${d}"/><rect x="${x - h * 0.04}" y="${base - h * 0.08}" width="${h * 0.08}" height="${h * 0.1}"/>`;
  }
  function flake(x, y, r, sw = 5) {
    let s = `<g stroke-width="${sw}" stroke-linecap="round" fill="none" class="st">`;
    for (let i = 0; i < 3; i++) {
      const a = i * Math.PI / 3 + Math.PI / 6;
      s += `<line x1="${x - Math.cos(a) * r}" y1="${y - Math.sin(a) * r}" x2="${x + Math.cos(a) * r}" y2="${y + Math.sin(a) * r}"/>`;
    }
    return s + '</g>';
  }
  function starPath(x, y, R, rot = -90, inner = 0.5) {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = (rot + i * 36) * Math.PI / 180, r = i % 2 ? R * inner : R;
      d += (i ? 'L' : 'M') + (x + Math.cos(a) * r).toFixed(1) + ' ' + (y + Math.sin(a) * r).toFixed(1);
    }
    return d + 'Z';
  }
  function text(x, y, str, size, opt = {}) {
    const fam = opt.serif === false ? "'DM Sans'" : "'Playfair Display'";
    return `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" text-anchor="middle"` +
      ` font-style="${opt.italic ? 'italic' : 'normal'}" font-weight="${opt.weight || 400}" letter-spacing="${opt.ls || 0}">${esc(str)}</text>`;
  }
  // Name passt sich der Länge an (max. Breite in px)
  function nameSize(name, max, base) {
    const est = [...name].length * base * 0.54;
    return est > max ? Math.floor(base * max / est) : base;
  }

  // ── Design 1: Winterwald ───────────────────────────────────────────────
  function winterwald(name, year) {
    let s = text(CX, 52, 'FROHE WEIHNACHTEN', 32, { serif: false, weight: 700, ls: 3.5 });
    const ns = nameSize(name, 520, 185);
    s += text(CX, 100 + ns * 0.72, name, ns, { italic: true });
    s += text(CX, 128 + ns * 0.72 + 24, year, 32, { serif: false, weight: 500, ls: 10 });
    const xs = [30, 78, 120, 168, 215, 262, 296, 330, 377, 424, 470, 515, 562].map(x => CX + (x - CX) * 0.82);
    const hs = [80, 105, 70, 118, 88, 110, 132, 110, 88, 118, 70, 105, 80];
    xs.forEach((x, i) => { s += tree(x, H - 14, hs[i]); });
    s += `<rect x="${CX - 250}" y="${H - 18}" width="500" height="18" rx="9"/>`;
    s += flake(CX - 238, 42, 11) + flake(CX + 238, 42, 11);
    return s;
  }

  // ── Design 2: Plätzchenzeit ────────────────────────────────────────────
  function plaetzchen(name, year) {
    let s = `<path d="${starPath(CX, 96, 72, -90, 0.56)}" fill="none" class="st" stroke-width="9" stroke-linejoin="round"/>`;
    s += `<path d="${starPath(CX, 96, 48, -90, 0.56)}" fill="none" class="st" stroke-width="6" stroke-dasharray="8 9" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += `<circle cx="${CX}" cy="96" r="8"/>`;
    s += text(CX, 222, 'Plätzchen-Profi', 64, { italic: true });
    const ns = nameSize(name, 530, 130);
    s += text(CX, 262 + ns * 0.78, name, ns);
    s += text(CX, 290 + ns * 0.78 + 34, 'WEIHNACHTEN ' + year, 30, { serif: false, weight: 700, ls: 6 });
    s += `<path d="${starPath(CX - 125, 110, 18, -90, 0.45)}"/><path d="${starPath(CX + 125, 110, 18, -90, 0.45)}"/>`;
    s += `<path d="${starPath(CX - 150, 60, 10, -90, 0.45)}"/><path d="${starPath(CX + 150, 60, 10, -90, 0.45)}"/>`;
    return s;
  }

  // ── Design 3: Rentier (Line-Art) ───────────────────────────────────────
  function rentier(name, year) {
    const x = CX, y = 196, sc = 0.92;
    let s = `<g transform="translate(${x} ${y}) scale(${sc})" fill="none" class="st" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
      <path d="M-55 -20 C-60 30 -35 95 0 105 C35 95 60 30 55 -20 C45 -55 -45 -55 -55 -20 Z"/>
      <path d="M-50 -30 C-95 -40 -110 -20 -100 -5 C-85 5 -65 -5 -52 -15"/>
      <path d="M50 -30 C95 -40 110 -20 100 -5 C85 5 65 -5 52 -15"/>
      <path d="M-30 -48 C-45 -95 -70 -120 -95 -150 M-50 -90 C-80 -95 -100 -85 -115 -100 M-62 -110 C-60 -140 -50 -160 -40 -175 M-80 -133 C-105 -140 -125 -160 -130 -175"/>
      <path d="M30 -48 C45 -95 70 -120 95 -150 M50 -90 C80 -95 100 -85 115 -100 M62 -110 C60 -140 50 -160 40 -175 M80 -133 C105 -140 125 -160 130 -175"/>
      <path d="M-30 15 Q-22 23 -14 15 M14 15 Q22 23 30 15"/>
    </g><circle cx="${x}" cy="${y + 88 * sc}" r="${17 * sc}"/>`;
    const ns = nameSize(name, 530, 120);
    s += text(CX, 330 + ns * 0.72, name, ns, { italic: true });
    s += text(CX, 354 + ns * 0.72 + 30, 'FROHE WEIHNACHTEN ' + year, 28, { serif: false, weight: 700, ls: 4 });
    s += `<path d="${starPath(CX - 150, 230, 15, -90, 0.45)}"/><path d="${starPath(CX + 150, 230, 15, -90, 0.45)}"/>`;
    s += `<path d="${starPath(CX - 125, 280, 8, -90, 0.45)}"/><path d="${starPath(CX + 125, 280, 8, -90, 0.45)}"/>`;
    return s;
  }

  // ── Design 4: Wunschtext mit Herz ──────────────────────────────────────
  // Text frei, Zeilenumbruch mit „/“ (max. 3 Zeilen). Jahr wird hier nicht verwendet.
  function heart(x, y, w) {
    const k = w / 24;
    return `<path transform="translate(${x} ${y}) scale(${k})" d="M0 6 C-3 -1 -12 -2 -12 6 C-12 12 -5 16 0 21 C5 16 12 12 12 6 C12 -2 3 -1 0 6Z"/>`;
  }
  function wunschtext(txt) {
    const lines = String(txt).split('/').map(l => l.trim()).filter(Boolean).slice(0, 3);
    const longest = Math.max(...lines.map(l => [...l].length));
    let fs = Math.min(lines.length === 1 ? 116 : lines.length === 2 ? 92 : 72, nameSize('x'.repeat(longest), 470, 116));
    const lh = fs * 1.08, block = lh * lines.length + 26 + 62, top = Math.max((H - block) / 2 + 20, 70) + fs * 0.78;
    let s = '';
    lines.forEach((l, i) => { s += text(CX, top + i * lh, l, fs, { italic: true }); });
    s += heart(CX, top + (lines.length - 1) * lh + 40, 62);
    const hy = top + (lines.length - 1) * lh + 40 + 30;
    s += `<path d="${starPath(CX - 70, hy, 13, -90, 0.45)}"/><path d="${starPath(CX + 70, hy, 13, -90, 0.45)}"/>`;
    s += `<path d="${starPath(CX - 105, hy - 18, 7, -90, 0.45)}"/><path d="${starPath(CX + 105, hy - 18, 7, -90, 0.45)}"/>`;
    return s;
  }

  // ── Design „Herz“ (aktuelles Design, nach Referenzfoto) ──────────────
  // Wunschtext in schmalen Handschrift-Großbuchstaben (Amatic SC Bold), darunter ein Herz. Umbruch mit „/“.
  function herz(txt) {
    const lines = String(txt).split('/').map(l => l.trim().toUpperCase()).filter(Boolean).slice(0, 3);
    const fs = 118, lh = fs * 1.02;
    let s = '';
    lines.forEach((l, i) => { s += `<text x="${CX}" y="${i * lh}" font-family="'Amatic SC'" font-weight="700" font-size="${fs}" text-anchor="middle" letter-spacing="4">${esc(l)}</text>`; });
    s += heart(CX, (lines.length - 1) * lh + 52, 66);
    return s;
  }

  const DESIGNS = {
    herz: { label: 'Wunschtext mit Herz', fn: herz },
    wunschtext: { label: 'Wunschtext', fn: wunschtext },
    winterwald: { label: 'Winterwald', fn: winterwald },
    plaetzchen: { label: 'Plätzchenzeit', fn: plaetzchen },
    rentier: { label: 'Rentier', fn: rentier },
  };

  function designSVG(id, { name = 'Lena', year = '2026', ink = '#000000', fontFaceCss = '', bg = 'none' } = {}) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">` +
      `<style>${fontFaceCss} .st{stroke:${ink}}</style>` +
      (bg !== 'none' ? `<rect width="${W}" height="${H}" fill="${bg}"/>` : '') +
      `<g class="art" fill="${ink}">` + DESIGNS[id].fn(name, year) + `</g></svg>`;
  }

  // Im Browser: Motiv so groß wie möglich und mittig in die Gravurfläche setzen.
  // margin = Sicherheitsabstand in px (16 px ≈ 1,4 mm), maxScale begrenzt sehr kurze Texte.
  async function fitDesign(svg, { margin = 16, maxScale = 2.2 } = {}) {
    const box = document.createElement('div');
    box.style.cssText = 'position:absolute;left:-9999px;top:0;width:' + W + 'px;height:' + H + 'px';
    box.innerHTML = svg; document.body.appendChild(box);
    await document.fonts.ready; await new Promise(r => requestAnimationFrame(r));
    const g = box.querySelector('g.art'), bb = g.getBBox(), pad = 5; // pad ≈ halbe Strichstärke
    const bw = bb.width + 2 * pad, bh = bb.height + 2 * pad;
    const k = Math.min((W - 2 * margin) / bw, (H - 2 * margin) / bh, maxScale);
    const tx = W / 2 - k * (bb.x + bb.width / 2), ty = H / 2 - k * (bb.y + bb.height / 2);
    g.setAttribute('transform', `translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${k.toFixed(4)})`);
    g.querySelectorAll('[stroke-width]').forEach(e => e.setAttribute('vector-effect', 'none'));
    const out = box.innerHTML; box.remove(); return out;
  }

  root.G4Y_MUG = { W, H, DPI: 300, DESIGNS, designSVG, fitDesign };
})(typeof window !== 'undefined' ? window : globalThis);
