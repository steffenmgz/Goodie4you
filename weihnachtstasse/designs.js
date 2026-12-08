// goodie4you Weihnachtstasse – Designs als SVG (Druckbereich Rundumdruck 2700 × 1100 px)
// Der Henkel sitzt an der Naht (linker und rechter Rand). Seite A = linke Hälfte, Seite B = rechte Hälfte.
// designSVG(id, { name, year, fontFaceCss }) -> SVG-String
// Alle Motive sind eigene, schlichte Vektor-Zeichnungen (keine fremden Figuren/Marken).

(function (root) {
  const W = 2700, H = 1100, QA = 675, QB = 2025;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  // ── Bausteine ──────────────────────────────────────────────────────────
  function tree(x, base, h, fill) {
    const w = h * 0.62, t = h / 3;
    let d = '';
    for (let i = 0; i < 3; i++) {
      const top = base - h + i * t * 0.78, bot = top + t * 1.35, ww = w * (0.55 + i * 0.25) / 2;
      d += `M${x} ${top} L${x + ww} ${bot} L${x - ww} ${bot} Z `;
    }
    return `<path d="${d}" fill="${fill}"/><rect x="${x - h * 0.035}" y="${base - h * 0.08}" width="${h * 0.07}" height="${h * 0.1}" fill="${fill}"/>`;
  }
  function flake(x, y, r, c, sw = 6) {
    let s = `<g stroke="${c}" stroke-width="${sw}" stroke-linecap="round">`;
    for (let i = 0; i < 3; i++) {
      const a = i * Math.PI / 3;
      s += `<line x1="${x - Math.cos(a) * r}" y1="${y - Math.sin(a) * r}" x2="${x + Math.cos(a) * r}" y2="${y + Math.sin(a) * r}"/>`;
    }
    return s + '</g>';
  }
  function star(x, y, R, fill, rot = -90, inner = 0.5, extra = '') {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = (rot + i * 36) * Math.PI / 180, r = i % 2 ? R * inner : R;
      d += (i ? 'L' : 'M') + (x + Math.cos(a) * r).toFixed(1) + ' ' + (y + Math.sin(a) * r).toFixed(1);
    }
    return `<path d="${d}Z" fill="${fill}" stroke-linejoin="round" ${extra}/>`;
  }
  function cookie(x, y, R, rot) {
    // Lebkuchen-Stern mit Zuckerguss-Linie
    return star(x, y, R, '#C2834A', rot, 0.55, `stroke="#C2834A" stroke-width="${R * 0.22}"`) +
      star(x, y, R * 0.72, 'none', rot, 0.55, `stroke="#fff" stroke-width="${R * 0.07}" stroke-dasharray="${R * 0.12} ${R * 0.1}" stroke-linecap="round"`) +
      `<circle cx="${x}" cy="${y}" r="${R * 0.1}" fill="#B23A31"/>`;
  }
  function heart(x, y, s, c) {
    return `<path transform="translate(${x} ${y}) scale(${s})" d="M0 6 C-8 -4 -20 2 -12 12 L0 24 L12 12 C20 2 8 -4 0 6Z" fill="${c}"/>`;
  }
  function text(x, y, str, size, opt = {}) {
    const fam = opt.serif === false ? "'DM Sans'" : "'Playfair Display'";
    return `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" text-anchor="middle"` +
      ` font-style="${opt.italic ? 'italic' : 'normal'}" font-weight="${opt.weight || 400}"` +
      ` letter-spacing="${opt.ls || 0}" fill="${opt.fill || '#0E0E0E'}"` +
      (opt.fit ? ` textLength="${opt.fit}" lengthAdjust="spacingAndGlyphs"` : '') + `>${esc(str)}</text>`;
  }
  // Name: Schriftgröße passt sich der Länge an (max. Breite ~1000 px pro Seite)
  function nameSize(name, max, base) {
    const est = name.length * base * 0.5;
    return est > max ? Math.floor(base * max / est) : base;
  }

  // ── Design 1: Winterwald ───────────────────────────────────────────────
  function winterwald(name, year) {
    const G = '#1F3B2D', S = '#7C9A82', A = '#C9B79C';
    let s = '';
    // Wald am unteren Rand über die ganze Breite
    const rnd = mulberry(7);
    for (let x = -40; x < W + 60; x += 70 + rnd() * 50) {
      const big = rnd() > 0.45;
      s += tree(x, H - 40, big ? 200 + rnd() * 100 : 130 + rnd() * 60, big ? G : S);
    }
    s += `<rect x="0" y="${H - 48}" width="${W}" height="48" fill="${G}"/>`;
    // Schneeflocken oben
    for (const [x, y] of scatter(rnd, 40, 90, (x, y) => y < 560 && !(Math.abs(x - QA) < 560 && y > 110) && !(Math.abs(x - QB) < 560 && y > 90))) {
      s += rnd() > 0.5 ? flake(x, y, 14 + rnd() * 12, A, 5) : `<circle cx="${x}" cy="${y}" r="${5 + rnd() * 6}" fill="${A}"/>`;
    }
    // Seite A: Name
    const ns = nameSize(name, 820, 230);
    s += text(QA, 210, 'FROHE WEIHNACHTEN', 54, { serif: false, weight: 700, ls: 12, fill: S });
    s += text(QA, 210 + ns * 0.95, name, ns, { italic: true, fill: G });
    s += text(QA, 300 + ns * 0.95, year, 54, { serif: false, weight: 500, ls: 18, fill: A });
    // Seite B: großer Stern + Spruch
    s += star(QB, 210, 95, A, -90, 0.42);
    s += text(QB, 420, 'Winterzauber', 150, { italic: true, fill: G });
    s += text(QB, 510, 'KAKAO · KERZEN · KUSCHELZEIT', 46, { serif: false, weight: 700, ls: 8, fill: S });
    return s;
  }

  // ── Design 2: Plätzchenzeit ────────────────────────────────────────────
  function plaetzchen(name, year) {
    const R = '#B23A31', B = '#7A4B2A';
    let s = '';
    const rnd = mulberry(21);
    // Streumuster aus Keksen, Herzen, Punkten – Textflächen frei lassen
    for (const [x, y] of scatter(rnd, 60, 150, (x, y) => !(Math.abs(x - QA) < 580 && y > 70 && y < 880) && !(Math.abs(x - QB) < 500 && y > 130 && y < 860))) {
      const k = rnd();
      s += k < 0.45 ? cookie(x, y, 46 + rnd() * 26, rnd() * 72) : k < 0.7 ? heart(x, y, 2 + rnd(), R) : `<circle cx="${x}" cy="${y}" r="${7 + rnd() * 7}" fill="${rnd() > 0.5 ? R : '#E6C9A3'}"/>`;
    }
    const ns = nameSize(name, 820, 220);
    s += text(QA, 250, 'Plätzchen-Profi', 120, { italic: true, fill: R });
    s += `<line x1="${QA - 260}" y1="320" x2="${QA + 260}" y2="320" stroke="${B}" stroke-width="5" stroke-dasharray="2 18" stroke-linecap="round"/>`;
    s += text(QA, 340 + ns * 0.85, name, ns, { fill: B });
    s += text(QA, 450 + ns * 0.85, 'WEIHNACHTEN ' + year, 50, { serif: false, weight: 700, ls: 14, fill: R });
    // Seite B
    s += cookie(QB, 330, 150, 0);
    s += text(QB, 640, 'Naschen erlaubt', 120, { italic: true, fill: R });
    s += text(QB, 730, 'NUR NOCH EIN PLÄTZCHEN …', 44, { serif: false, weight: 700, ls: 8, fill: B });
    return s;
  }

  // ── Design 3: Rentier (Line-Art) ───────────────────────────────────────
  function reindeer(x, y, sc) {
    const k = '#0E0E0E';
    return `<g transform="translate(${x} ${y}) scale(${sc})" fill="none" stroke="${k}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M-55 -20 C-60 30 -35 95 0 105 C35 95 60 30 55 -20 C45 -55 -45 -55 -55 -20 Z"/>
      <path d="M-50 -30 C-95 -40 -110 -20 -100 -5 C-85 5 -65 -5 -52 -15"/>
      <path d="M50 -30 C95 -40 110 -20 100 -5 C85 5 65 -5 52 -15"/>
      <path d="M-30 -48 C-45 -95 -70 -120 -95 -150 M-50 -90 C-80 -95 -100 -85 -115 -100 M-62 -110 C-60 -140 -50 -160 -40 -175 M-80 -133 C-105 -140 -125 -160 -130 -180"/>
      <path d="M30 -48 C45 -95 70 -120 95 -150 M50 -90 C80 -95 100 -85 115 -100 M62 -110 C60 -140 50 -160 40 -175 M80 -133 C105 -140 125 -160 130 -180"/>
      <path d="M-30 15 Q-22 23 -14 15 M14 15 Q22 23 30 15"/>
      <path d="M-12 70 Q0 80 12 70" />
    </g>
    <circle cx="${x}" cy="${y + 88 * sc}" r="${17 * sc}" fill="#B23A31"/>`;
  }
  function rentier(name, year) {
    const A = '#C9B79C', R = '#B23A31';
    let s = '';
    const rnd = mulberry(5);
    for (let i = 0; i < 70; i++) {
      const x = rnd() * W, y = 40 + rnd() * (H - 80);
      if (Math.abs(x - QA) < 600 || Math.abs(x - QB) < 420) continue;
      s += rnd() > 0.35 ? star(x, y, 10 + rnd() * 14, A, -90, 0.45) : `<circle cx="${x}" cy="${y}" r="5" fill="${R}"/>`;
    }
    s += reindeer(QA, 430, 1.55);
    const ns = nameSize(name, 820, 190);
    s += text(QA, 820 + ns * 0.2, name, ns, { italic: true });
    s += text(QA, 940 + ns * 0.2 - 40, 'FROHE WEIHNACHTEN ' + year, 40, { serif: false, weight: 700, ls: 6, fill: R });
    // Seite B
    s += star(QB - 140, 300, 34, A, -90, 0.45) + star(QB + 150, 250, 22, A, -90, 0.45) + star(QB + 40, 200, 16, R, -90, 0.45);
    s += text(QB, 520, 'Fröhlich', 170, { italic: true });
    s += text(QB, 690, '& festlich', 170, { italic: true });
    s += `<line x1="${QB - 120}" y1="790" x2="${QB + 120}" y2="790" stroke="${R}" stroke-width="6" stroke-linecap="round"/>`;
    return s;
  }

  function scatter(rnd, n, minD, ok) {
    const pts = [];
    for (let t = 0; t < n * 40 && pts.length < n; t++) {
      const x = rnd() * W, y = 30 + rnd() * (H - 60);
      if (!ok(x, y)) continue;
      if (pts.some(p => (p[0] - x) ** 2 + (p[1] - y) ** 2 < minD * minD)) continue;
      pts.push([x, y]);
    }
    return pts;
  }
  function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  const DESIGNS = {
    winterwald: { label: 'Winterwald', fn: winterwald },
    plaetzchen: { label: 'Plätzchenzeit', fn: plaetzchen },
    rentier: { label: 'Rentier', fn: rentier },
  };

  function designSVG(id, { name = 'Lena', year = '2026', fontFaceCss = '', bg = '#ffffff' } = {}) {
    const d = DESIGNS[id];
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">` +
      (fontFaceCss ? `<style>${fontFaceCss}</style>` : '') +
      `<rect width="${W}" height="${H}" fill="${bg}"/>` + d.fn(name, year) + `</svg>`;
  }

  root.G4Y_MUG = { W, H, DESIGNS, designSVG };
})(typeof window !== 'undefined' ? window : globalThis);
