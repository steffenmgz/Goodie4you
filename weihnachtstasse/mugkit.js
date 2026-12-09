// Gemeinsamer Tassenbau (Print-Labs „Steingut Mug White“) für Szenen mit mehreren Tassen.
// buildMug({ design, name, year, cocoa }) -> THREE.Group, Gravur zeigt nach +z (Kamera), Henkel rechts.
import * as THREE from 'three';
export const R = 42, HGT = 100;
const CIRC = 2 * Math.PI * R, PXMM = 16, ENG_W = 50, ENG_H = 44, ENG_CY = 60, CLAY_Y = 29, INK = '#9a9083';
let seed = 12345; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
export { rnd };

function b64(url) {
  return new Promise((res, rej) => {
    const x = new XMLHttpRequest(); x.open('GET', url); x.responseType = 'arraybuffer';
    x.onload = () => { const u = new Uint8Array(x.response); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); res(btoa(s)); };
    x.onerror = rej; x.send();
  });
}
let FONTS;
async function fontCss() {
  if (FONTS) return FONTS;
  const f = [['Amatic SC', 'normal', 700, 'amatic-sc-latin-700-normal'], ['Playfair Display', 'normal', 400, 'playfair-display-latin-400-normal'], ['Playfair Display', 'italic', 400, 'playfair-display-latin-400-italic'],
    ['DM Sans', 'normal', 500, 'dm-sans-latin-500-normal'], ['DM Sans', 'normal', 700, 'dm-sans-latin-700-normal']];
  let css = '';
  for (const [fam, st, wt, file] of f) css += `@font-face{font-family:'${fam}';font-style:${st};font-weight:${wt};src:url(data:font/woff2;base64,${await b64('assets/fonts/' + file + '.woff2')}) format('woff2')}`;
  return (FONTS = css);
}
function speckle(g, w, h, density, scale) {
  const n = w * h * density;
  for (let i = 0; i < n; i++) {
    const x = rnd() * w, y = rnd() * h, r = (0.25 + rnd() * rnd() * 1.1) * scale;
    g.fillStyle = `rgba(${40 + rnd() * 40},${35 + rnd() * 30},${30 + rnd() * 25},${0.55 + rnd() * 0.4})`;
    g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  }
}
const tex = (c, srgb) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t; };
async function outerTextures(design, name, year) {
  const cw = Math.round(CIRC * PXMM), ch = Math.round(HGT * PXMM);
  const mk = () => { const c = document.createElement('canvas'); c.width = cw; c.height = ch; return [c, c.getContext('2d')]; };
  const [col, g] = mk(), [rough, gr] = mk(), [coat, gc] = mk();
  const yPx = mm => ch - mm * PXMM;
  const edge = []; for (let x = 0; x <= cw; x += 20) edge.push([x, yPx(CLAY_Y + Math.sin(x / 210) * 0.9 + Math.sin(x / 57 + 1) * 0.4 + (rnd() - 0.5) * 0.3)]);
  const clayPath = ctx => { ctx.beginPath(); ctx.moveTo(0, ch); edge.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(cw, ch); ctx.closePath(); };
  g.fillStyle = '#f6f3ee'; g.fillRect(0, 0, cw, ch);
  speckle(g, cw, ch, 0.0008, PXMM / 4);
  clayPath(g); g.fillStyle = '#cfb79c'; g.fill();
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${150 + rnd() * 60},${110 + rnd() * 50},${80 + rnd() * 40},.18)`; const x = rnd() * cw, y = yPx(rnd() * CLAY_Y); g.fillRect(x, y, 2 + rnd() * 3, 2 + rnd() * 3); }
  g.strokeStyle = 'rgba(190,170,145,.8)'; g.lineWidth = PXMM * 0.5; g.beginPath(); edge.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke();
  gr.fillStyle = '#5a5a5a'; gr.fillRect(0, 0, cw, ch); clayPath(gr); gr.fillStyle = '#f0f0f0'; gr.fill();
  gc.fillStyle = '#ffffff'; gc.fillRect(0, 0, cw, ch); clayPath(gc); gc.fillStyle = '#000'; gc.fill();
  const svg = await G4Y_MUG.fitDesign(G4Y_MUG.designSVG(design, { name, year, ink: INK, fontFaceCss: await fontCss() }));
  const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await img.decode();
  await new Promise(r => setTimeout(r, 150));
  const ew = ENG_W * PXMM, eh = ENG_H * PXMM, ex = 0.75 * cw - ew / 2, ey = yPx(ENG_CY + ENG_H / 2);
  g.drawImage(img, ex, ey, ew, eh);
  const sil = document.createElement('canvas'); sil.width = ew; sil.height = eh; const gs = sil.getContext('2d');
  gs.drawImage(img, 0, 0, ew, eh); gs.globalCompositeOperation = 'source-in';
  gs.fillStyle = '#e6e6e6'; gs.fillRect(0, 0, ew, eh); gr.drawImage(sil, ex, ey);
  gs.fillStyle = '#000'; gs.fillRect(0, 0, ew, eh); gc.drawImage(sil, ex, ey);
  return { map: tex(col, true), roughnessMap: tex(rough), clearcoatMap: tex(coat) };
}
function speckleTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d');
  g.fillStyle = '#f6f3ee'; g.fillRect(0, 0, 1024, 1024); speckle(g, 1024, 1024, 0.0008, 4);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function cocoaTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d');
  const gr = g.createRadialGradient(256, 256, 20, 256, 256, 256);
  gr.addColorStop(0, '#d9b994'); gr.addColorStop(0.55, '#b58a62'); gr.addColorStop(0.85, '#7a4f33'); gr.addColorStop(1, '#5c3a25');
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(245,232,214,${0.25 + rnd() * 0.4})`; g.beginPath(); g.arc(256 + (rnd() - 0.5) * 300, 256 + (rnd() - 0.5) * 300, 2 + rnd() * 9, 0, 7); g.fill(); }
  return tex(c, true);
}
export async function buildMug({ design = 'wunschtext', name = 'Dein/Wunschtext', year = '2026', cocoa = false, marshmallows = false } = {}) {
  const mug = new THREE.Group(), SEG = 160;
  const outer = [];
  for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI / 2; outer.push(new THREE.Vector2(R - 12 + Math.sin(a) * 11, 12 - Math.cos(a) * 11.5)); }
  outer.unshift(new THREE.Vector2(0.01, 0.5));
  outer.push(new THREE.Vector2(R - 0.4, 22), new THREE.Vector2(R, 40), new THREE.Vector2(R, HGT - 2));
  for (let i = 1; i <= 8; i++) { const a = i / 8 * Math.PI; outer.push(new THREE.Vector2(R - 2 + Math.cos(a) * 2, HGT - 2 + Math.sin(a) * 2)); }
  const og = new THREE.LatheGeometry(outer, SEG);
  { const pos = og.attributes.position, uv = og.attributes.uv; for (let i = 0; i < pos.count; i++) uv.setY(i, Math.min(pos.getY(i) / HGT, 0.999)); }
  const om = new THREE.Mesh(og, new THREE.MeshPhysicalMaterial({ ...(await outerTextures(design, name, year)), roughness: 1, clearcoat: 1, clearcoatRoughness: 0.12 }));
  om.castShadow = true; om.receiveShadow = true; mug.add(om);
  const sp = speckleTexture(); sp.repeat.set(6, 1);
  const glaze = { map: sp, roughness: 0.38, clearcoat: 1, clearcoatRoughness: 0.12 };
  const inner = [new THREE.Vector2(0.01, 9), new THREE.Vector2(R - 12, 9)];
  for (let i = 1; i <= 6; i++) { const a = i / 6 * Math.PI / 2; inner.push(new THREE.Vector2(R - 12 + Math.sin(a) * 8, 17 - Math.cos(a) * 8)); }
  inner.push(new THREE.Vector2(R - 4, HGT - 2));
  const im = new THREE.Mesh(new THREE.LatheGeometry(inner, SEG), new THREE.MeshPhysicalMaterial({ ...glaze, side: THREE.BackSide }));
  im.receiveShadow = true; mug.add(im);
  if (cocoa) {
    const lv = HGT - 14, lr = R - 4 - 0.4;
    const disk = new THREE.Mesh(new THREE.CircleGeometry(lr, 96), new THREE.MeshPhysicalMaterial({ map: cocoaTexture(), roughness: 0.55, clearcoat: 0.3 }));
    disk.rotation.x = -Math.PI / 2; disk.position.y = lv; disk.receiveShadow = true; mug.add(disk);
    if (marshmallows) for (let i = 0; i < 7; i++) {
      const a = rnd() * 7, rr = rnd() * (lr - 9);
      const m = new THREE.Mesh(new THREE.BoxGeometry(9, 7, 9, 2, 2, 2), new THREE.MeshStandardMaterial({ color: i % 3 ? '#fbf6ef' : '#f4d9dc', roughness: 0.9 }));
      m.position.set(Math.cos(a) * rr, lv + 2.5, Math.sin(a) * rr); m.rotation.set(rnd(), rnd() * 3, rnd()); m.castShadow = true; mug.add(m);
    }
  }
  const hc = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 84, R - 3), new THREE.Vector3(0, 86, R + 14), new THREE.Vector3(0, 82, R + 27),
    new THREE.Vector3(0, 66, R + 30), new THREE.Vector3(0, 46, R + 29), new THREE.Vector3(0, 36, R + 22),
    new THREE.Vector3(0, 33, R + 10), new THREE.Vector3(0, 33, R - 3)]);
  const handle = new THREE.Mesh(new THREE.TubeGeometry(hc, 160, 4.9, 32, false), new THREE.MeshPhysicalMaterial({ ...glaze, map: speckleTexture() }));
  handle.scale.set(1.55, 1, 1); handle.castShadow = true; mug.add(handle);
  mug.rotation.y = -(0.75 * 2 * Math.PI);
  const wrap = new THREE.Group(); wrap.add(mug); return wrap;
}
export const ENGRAVE_CY = ENG_CY;
