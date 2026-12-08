// Requisiten und Untergründe für die Produkt-Szenen (alle Maße in mm, prozedural, keine fremden Bilder)
import * as THREE from 'three';
import { rnd } from './mugkit.js';
const cv = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const T = (c, rep = 1, srgb = true) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.anisotropy = 16; return t; };
const noise = (g, w, h, n, f) => { for (let i = 0; i < n; i++) { g.fillStyle = f(); g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 2); } };

// ── Untergründe ────────────────────────────────────────────
export function surface(kind) {
  const S = 2048, [c, g] = cv(S);
  if (kind === 'wood' || kind === 'darkwood') {
    const dark = kind === 'darkwood', base = dark ? [92, 62, 42] : [222, 196, 160];
    const planks = 4, pw = S / planks;
    for (let p = 0; p < planks; p++) {
      const v = (rnd() - 0.5) * 18;
      g.fillStyle = `rgb(${base[0] + v},${base[1] + v * 0.8},${base[2] + v * 0.6})`; g.fillRect(p * pw, 0, pw, S);
      for (let k = 0; k < 90; k++) {
        const x0 = p * pw + rnd() * pw, amp = 4 + rnd() * 14, fr = 0.002 + rnd() * 0.004, ph = rnd() * 7, d = rnd() < 0.5 ? -1 : 1;
        g.strokeStyle = `rgba(${dark ? 40 : 150},${dark ? 25 : 110},${dark ? 15 : 70},${0.05 + rnd() * 0.12})`; g.lineWidth = 0.6 + rnd() * 2.2;
        g.beginPath(); for (let y = 0; y <= S; y += 16) { const x = x0 + Math.sin(y * fr + ph) * amp * d; y ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
      }
      g.fillStyle = dark ? 'rgba(20,12,6,.6)' : 'rgba(120,90,60,.45)'; g.fillRect(p * pw, 0, 3, S);
    }
    noise(g, S, S, 60000, () => `rgba(${dark ? 30 : 120},${dark ? 20 : 90},${dark ? 10 : 60},${rnd() * 0.08})`);
    return T(c, 1);
  }
  if (kind === 'linen') {
    g.fillStyle = '#eee6d9'; g.fillRect(0, 0, S, S);
    for (let y = 0; y < S; y += 3) { g.fillStyle = `rgba(${150 + rnd() * 40},${130 + rnd() * 30},${100 + rnd() * 30},${0.05 + rnd() * 0.07})`; g.fillRect(0, y, S, 1.3); }
    for (let x = 0; x < S; x += 3) { g.fillStyle = `rgba(255,255,255,${0.04 + rnd() * 0.08})`; g.fillRect(x, 0, 1.3, S); }
    g.filter = 'blur(40px)';
    for (let i = 0; i < 26; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(255,255,255,.18)' : 'rgba(150,125,95,.10)'; g.beginPath(); g.ellipse(rnd() * S, rnd() * S, 60 + rnd() * 240, 20 + rnd() * 60, rnd() * 3, 0, 7); g.fill(); }
    g.filter = 'none'; noise(g, S, S, 40000, () => `rgba(120,100,80,${rnd() * 0.08})`);
    return T(c, 1.4);
  }
  if (kind === 'knit') {
    g.fillStyle = '#ece3d4'; g.fillRect(0, 0, S, S);
    const cw = 32, rh = 26;
    for (let y = 0; y < S; y += rh) for (let x = 0; x < S; x += cw) {
      for (const s of [-1, 1]) {
        const cx = x + cw / 2 + s * cw / 4;
        const gr = g.createLinearGradient(cx - 8, 0, cx + 8, 0); gr.addColorStop(0, 'rgba(160,140,115,.35)'); gr.addColorStop(0.5, 'rgba(255,253,248,.55)'); gr.addColorStop(1, 'rgba(150,130,105,.35)');
        g.fillStyle = gr; g.save(); g.translate(cx, y + rh / 2); g.rotate(s * 0.45); g.beginPath(); g.ellipse(0, 0, 7.5, rh * 0.62, 0, 0, 7); g.fill(); g.restore();
      }
    }
    noise(g, S, S, 30000, () => `rgba(255,255,255,${rnd() * 0.15})`);
    return T(c, 2.2);
  }
  // marble / hell
  g.fillStyle = '#f3f1ed'; g.fillRect(0, 0, S, S);
  g.filter = 'blur(3px)';
  for (let k = 0; k < 14; k++) { g.strokeStyle = `rgba(150,145,140,${0.08 + rnd() * 0.14})`; g.lineWidth = 1 + rnd() * 4; let x = rnd() * S, y = rnd() * S; g.beginPath(); g.moveTo(x, y); for (let i = 0; i < 40; i++) { x += (rnd() - 0.3) * 80; y += (rnd() - 0.5) * 80; g.lineTo(x, y); } g.stroke(); }
  g.filter = 'none'; noise(g, S, S, 20000, () => `rgba(140,135,130,${rnd() * 0.05})`);
  return T(c, 1);
}

// ── Hintergrund: Wand + Bokeh, vorab weichgezeichnet ─────────
export function backdrop({ top = '#efe6d8', bottom = '#e3d6c3', bokeh = 0, bokehColors = ['#ffd79a', '#ffe9c4', '#ffc978'], bokehY = [0.05, 0.5], blur = 18, window: win = false, snow = 0 } = {}) {
  const W = 2048, H = 2048, [c, g] = cv(W, H);
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, top); gr.addColorStop(0.55, bottom); gr.addColorStop(1, bottom); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  if (win) { // Fenster mit Sprossen, sehr weich
    g.filter = 'blur(26px)'; g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(W * 0.18, H * 0.04, W * 0.64, H * 0.7);
    g.fillStyle = 'rgba(160,170,180,.35)'; g.fillRect(W * 0.49, H * 0.04, W * 0.02, H * 0.7); g.fillRect(W * 0.18, H * 0.36, W * 0.64, H * 0.02); g.filter = 'none';
  }
  g.filter = `blur(${blur}px)`;
  for (let i = 0; i < bokeh; i++) {
    const r = 18 + rnd() * 46, x = rnd() * W, y = H * (bokehY[0] + rnd() * (bokehY[1] - bokehY[0]));
    const col = bokehColors[Math.floor(rnd() * bokehColors.length)];
    const rg = g.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, col); rg.addColorStop(0.8, col); rg.addColorStop(1, 'rgba(255,255,255,0)');
    g.globalAlpha = 0.35 + rnd() * 0.55; g.fillStyle = rg; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  }
  g.globalAlpha = 1;
  for (let i = 0; i < snow; i++) { g.fillStyle = `rgba(255,255,255,${0.5 + rnd() * 0.5})`; g.beginPath(); g.arc(W * (0.18 + rnd() * 0.64), H * (0.04 + rnd() * 0.7), 2 + rnd() * 7, 0, 7); g.fill(); }
  g.filter = 'none';
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// ── Tannenzweig ───────────────────────────────────────────
export function firBranch(len = 260, { bend = 30, dense = 1, color = 0x2e4a36 } = {}) {
  const g = new THREE.Group();
  const pts = []; for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push(new THREE.Vector3(t * len, Math.sin(t * Math.PI) * 4, Math.sin(t * Math.PI * 0.9) * bend)); }
  const main = new THREE.CatmullRomCurve3(pts);
  const brown = new THREE.MeshStandardMaterial({ color: 0x6b4b33, roughness: 0.9 });
  const twigs = [main];
  for (let i = 0; i < 9; i++) {
    const t = 0.12 + i * 0.09, p = main.getPoint(t), tan = main.getTangent(t), s = i % 2 ? 1 : -1, l = (len * 0.32) * (1 - t * 0.6);
    const side = new THREE.Vector3(-tan.z, 0, tan.x).multiplyScalar(s);
    twigs.push(new THREE.CatmullRomCurve3([p, p.clone().add(tan.clone().multiplyScalar(l * 0.4)).add(side.clone().multiplyScalar(l * 0.45)), p.clone().add(tan.clone().multiplyScalar(l * 0.75)).add(side.clone().multiplyScalar(l * 0.8)).add(new THREE.Vector3(0, 3, 0))]));
  }
  const nGeo = new THREE.CylinderGeometry(0.22, 0.42, 1, 4); nGeo.translate(0, 0.5, 0);
  let count = 0; const needles = [];
  twigs.forEach((cu, k) => {
    const L = cu.getLength(), n = Math.floor(L * 2.2 * dense);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(cu, 40, k ? 0.9 : 1.8, 6, false), brown));
    for (let i = 0; i < n; i++) {
      const t = 0.03 + 0.97 * i / n, p = cu.getPoint(t), tan = cu.getTangent(t);
      for (let j = 0; j < 3; j++) needles.push([p, tan, rnd() * Math.PI * 2, (k ? 12 : 15) + rnd() * 7]);
    }
  });
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.55 });
  const inst = new THREE.InstancedMesh(nGeo, mat, needles.length); const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), col = new THREE.Color();
  needles.forEach(([p, tan, s, l], i) => {
    const side = new THREE.Vector3(-tan.z, 0, tan.x).normalize(), upv = new THREE.Vector3().crossVectors(side, tan).normalize();
    if (upv.y < 0) upv.negate();
    let ca = Math.cos(s), sa = Math.sin(s); if (sa < -0.2) sa = -0.2 - (sa + 0.2) * 0.3; // Nadeln eher nach oben/seitlich
    const dir = side.clone().multiplyScalar(ca).add(upv.clone().multiplyScalar(sa + 0.25)).add(tan.clone().multiplyScalar(0.55 + rnd() * 0.3));
    dir.normalize(); q.setFromUnitVectors(up, dir);
    m.compose(p, q, new THREE.Vector3(1, l, 1)); inst.setMatrixAt(i, m);
    col.setHex(color).offsetHSL((rnd() - 0.5) * 0.04, (rnd() - 0.5) * 0.1, (rnd() - 0.3) * 0.12); inst.setColorAt(i, col);
  });
  inst.castShadow = true; g.add(inst); return g;
}

// ── Sterne / Plätzchen / Ausstecher ─────────────────────────
function starShape(R, inner = 0.5, pts = 5, round = 0) {
  const s = new THREE.Shape();
  for (let i = 0; i < pts * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / pts, r = i % 2 ? R * inner : R; const x = Math.cos(a) * r, y = Math.sin(a) * r; i ? s.lineTo(x, y) : s.moveTo(x, y); }
  s.closePath(); return s;
}
function gingerTex() {
  const [c, g] = cv(256); g.fillStyle = '#b06a37'; g.fillRect(0, 0, 256, 256);
  noise(g, 256, 256, 5000, () => `rgba(${rnd() < 0.5 ? '70,35,15' : '210,150,95'},${rnd() * 0.25})`); return T(c, 0.05);
}
let GT;
export function starCookie(R = 30, { icing = true } = {}) {
  GT ??= gingerTex();
  const g = new THREE.Group();
  const geo = new THREE.ExtrudeGeometry(starShape(R, 0.55), { depth: 5, bevelEnabled: true, bevelThickness: 2, bevelSize: 2.5, bevelSegments: 4 });
  geo.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: GT, roughness: 0.85 })); m.castShadow = m.receiveShadow = true; g.add(m);
  if (icing) {
    const pts = []; for (let i = 0; i <= 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = (i % 2 ? R * 0.55 : R) * 0.72; pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r)); }
    const curve = new THREE.CatmullRomCurve3(pts, true, 'catmullrom', 0.05);
    const ic = new THREE.Mesh(new THREE.TubeGeometry(curve, 120, 1.4, 8, true), new THREE.MeshStandardMaterial({ color: 0xfbf7f0, roughness: 0.4 }));
    ic.position.y = 7.6; ic.scale.y = 0.6; ic.castShadow = true; g.add(ic);
    const dot = new THREE.Mesh(new THREE.SphereGeometry(3, 16, 12), ic.material); dot.position.y = 7.6; dot.scale.y = 0.5; g.add(dot);
  }
  return g;
}
export function cookieCutter(R = 34) {
  const s = starShape(R, 0.55); s.holes.push(starShape(R - 1.2, 0.55 * (R) / (R - 1.2) * 0.985));
  const geo = new THREE.ExtrudeGeometry(s, { depth: 16, bevelEnabled: false }); geo.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xd7d7d9, metalness: 1, roughness: 0.28 })); m.castShadow = true; return m;
}
export function plate(r = 120) {
  const prof = [new THREE.Vector2(0.01, 0), new THREE.Vector2(r * 0.62, 0), new THREE.Vector2(r * 0.66, 2), new THREE.Vector2(r * 0.7, 6), new THREE.Vector2(r, 12), new THREE.Vector2(r - 1, 14), new THREE.Vector2(r * 0.7, 9), new THREE.Vector2(0.01, 5)];
  const m = new THREE.Mesh(new THREE.LatheGeometry(prof, 120), new THREE.MeshPhysicalMaterial({ color: 0xf7f4ee, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.1 }));
  m.castShadow = m.receiveShadow = true; return m;
}

// ── Kerze, Geschenk, Kugeln ───────────────────────────────
export function candle(h = 90, r = 22) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 64), new THREE.MeshPhysicalMaterial({ color: 0xf6f0e5, roughness: 0.55, transmission: 0.15, thickness: 10 }));
  body.position.y = h / 2; body.castShadow = true; g.add(body);
  const top = new THREE.Mesh(new THREE.CircleGeometry(r * 0.96, 48), new THREE.MeshStandardMaterial({ color: 0xece2d1, roughness: 0.6 })); top.rotation.x = -Math.PI / 2; top.position.y = h - 1.5; g.add(top);
  const wick = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 8, 8), new THREE.MeshStandardMaterial({ color: 0x222222 })); wick.position.y = h + 2; g.add(wick);
  const flg = new THREE.SphereGeometry(3.4, 24, 16); { const pp = flg.attributes.position; for (let i = 0; i < pp.count; i++) { const y = pp.getY(i); const k = y > 0 ? 1 - y / 3.4 * 0.75 : 1; pp.setX(i, pp.getX(i) * k); pp.setZ(i, pp.getZ(i) * k); } }
  const fl = new THREE.Mesh(flg, new THREE.MeshBasicMaterial({ color: 0xfff3d0 })); fl.scale.set(1, 3, 1); fl.position.y = h + 12; g.add(fl);
  const glow = new THREE.Mesh(new THREE.SphereGeometry(6, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffc061, transparent: true, opacity: 0.16, depthWrite: false })); glow.scale.set(1, 1.9, 1); glow.position.y = h + 13; g.add(glow);
  const pl = new THREE.PointLight(0xffb45a, 6000, 600, 2); pl.position.y = h + 16; g.add(pl);
  return g;
}
function kraftTex() { const [c, g] = cv(512); g.fillStyle = '#c69c6d'; g.fillRect(0, 0, 512, 512); noise(g, 512, 512, 30000, () => `rgba(${rnd() < 0.5 ? '90,60,30' : '230,200,160'},${rnd() * 0.18})`); return T(c, 1); }
export function giftBox(w = 150, h = 90, d = 120, { ribbon = 0xe6d6bd, paper = null } = {}) {
  const g = new THREE.Group();
  const mat = paper ? new THREE.MeshStandardMaterial({ color: paper, roughness: 0.8 }) : new THREE.MeshStandardMaterial({ map: kraftTex(), roughness: 0.9 });
  const box = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); box.position.y = h / 2; box.castShadow = box.receiveShadow = true; g.add(box);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(w + 4, 16, d + 4), mat); lid.position.y = h - 6; lid.castShadow = true; g.add(lid);
  const rm = new THREE.MeshPhysicalMaterial({ color: ribbon, roughness: 0.32, sheen: 1, sheenColor: 0xffffff });
  const r1 = new THREE.Mesh(new THREE.BoxGeometry(14, h + 4.5, d + 5), rm); r1.position.y = h / 2 + 1.2; g.add(r1);
  const r2 = new THREE.Mesh(new THREE.BoxGeometry(w + 5, h + 4.5, 14), rm); r2.position.y = h / 2 + 1.2; g.add(r2);
  for (const s of [-1, 1]) { const loop = new THREE.Mesh(new THREE.TorusGeometry(16, 4.5, 12, 40), rm); loop.scale.set(1.3, 0.75, 0.5); loop.position.set(s * 19, h + 12, 0); loop.rotation.z = s * 0.35; loop.castShadow = true; g.add(loop); }
  const knot = new THREE.Mesh(new THREE.SphereGeometry(7, 16, 12), rm); knot.position.y = h + 6; g.add(knot);
  return g;
}
export function ornament(r = 16, color = 0xd9c3a0, { metal = 0.6, rough = 0.25 } = {}) {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), new THREE.MeshPhysicalMaterial({ color, metalness: metal, roughness: rough, clearcoat: 0.6 })); b.position.y = r; b.castShadow = true; g.add(b);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.25, r * 0.28, r * 0.3, 20), new THREE.MeshStandardMaterial({ color: 0xc8a96a, metalness: 1, roughness: 0.3 })); cap.position.y = r * 2.05; g.add(cap);
  return g;
}
export function pineCone(s = 1) {
  const g = new THREE.Group(), mat = new THREE.MeshStandardMaterial({ color: 0x7a5232, roughness: 0.85 });
  const geo = new THREE.SphereGeometry(5, 10, 8); geo.scale(1.3, 0.45, 1);
  for (let i = 0; i < 70; i++) { const t = i / 70, a = i * 2.4, y = t * 50, r = Math.sin(Math.PI * (0.15 + t * 0.85)) * 14 + 2;
    const sc = new THREE.Mesh(geo, mat); sc.position.set(Math.cos(a) * r * 0.8, y, Math.sin(a) * r * 0.8); sc.rotation.set(0.5, -a, 0.3); sc.castShadow = true; g.add(sc); }
  g.rotation.z = Math.PI / 2; g.scale.setScalar(s); return g;
}
