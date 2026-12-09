// Rendert alles für den Artikel Weihnachtstasse:
//   out/mugs/      3D-Tassen (transparent)            – Zwischenschritt
//   export/        Listingbilder 2000 × 2000 (JPG)
//   druckdateien/  Gravurdateien 591 × 520 px, 300 DPI, PNG transparent (schwarz = Gravur) je Design
// Aufruf: node export.js            alles
//         node export.js 1 4        nur Listingbild 1 und 4
//         node export.js druck winterwald "Familie Weber" 2026   eine Kunden-Druckdatei
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const dir = __dirname, url = f => 'file://' + path.join(dir, f);
const ctx = {}; new Function('window', fs.readFileSync(path.join(dir, 'listing.js'), 'utf8'))(ctx);
const LISTING = ctx.LISTING;
const args = process.argv.slice(2);
const mugFile = spec => spec.replace(/[|]/g, '_').replace(/[ /]/g, '-') + '.png';
const ARGS = ['--allow-file-access-from-files', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'];

// PNG mit 300 DPI kennzeichnen (pHYs-Chunk), wie von Print-Labs gefordert
function setDpi(file, dpi = 300) {
  const buf = fs.readFileSync(file), ppm = Math.round(dpi / 0.0254);
  const crcT = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  const crc = b => { let c = 0xFFFFFFFF; for (const x of b) c = crcT[(c ^ x) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  const data = Buffer.alloc(9); data.writeUInt32BE(ppm, 0); data.writeUInt32BE(ppm, 4); data[8] = 1;
  const type = Buffer.from('pHYs'), len = Buffer.alloc(4), c = Buffer.alloc(4);
  len.writeUInt32BE(9); c.writeUInt32BE(crc(Buffer.concat([type, data])));
  const ihdrEnd = 8 + 4 + 4 + 13 + 4;
  fs.writeFileSync(file, Buffer.concat([buf.subarray(0, ihdrEnd), len, type, data, c, buf.subarray(ihdrEnd)]));
}

async function druck(b, design, name, year, file) {
  const p = await b.newPage({ viewport: { width: 591, height: 520 } });
  await p.goto(url('print.html') + `?design=${design}&name=${encodeURIComponent(name)}&year=${year}&bg=transparent`);
  await p.waitForSelector('body[data-ready="1"]');
  await p.locator('#out').screenshot({ path: file, omitBackground: true });
  setDpi(file);
  await p.close(); console.log('✓', path.relative(dir, file));
}

(async () => {
  const b = await chromium.launch({ args: ARGS });
  if (args[0] === 'druck') {
    const [, design, name, year = '2026'] = args;
    fs.mkdirSync(path.join(dir, 'druckdateien'), { recursive: true });
    await druck(b, design, name, year, path.join(dir, 'druckdateien', `${design}_${name.replace(/[^\wäöüÄÖÜß-]+/g, '-')}${design === 'wunschtext' ? '' : '_' + year}.png`));
    return b.close();
  }
  const only = args.map(Number).filter(Boolean);
  const items = LISTING.filter(l => !only.length || only.includes(l.id));
  const specs = [...new Set(items.flatMap(l => [l.mug, l.mug2, ...(l.mugs || [])].filter(Boolean)))];
  fs.mkdirSync(path.join(dir, 'out/mugs'), { recursive: true });
  for (const s of specs) {
    const [design, name, turn = 0, zoom = 0, color = 'weiss'] = s.split('|');
    const p = await b.newPage({ viewport: { width: 1600, height: 1600 } });
    await p.goto(url('mug.html') + `?w=1600&h=1600&design=${design}&name=${encodeURIComponent(name)}&turn=${turn}&zoom=${zoom}&color=${color}`);
    await p.waitForSelector('body[data-ready="1"]', { timeout: 60000 });
    await p.screenshot({ path: path.join(dir, 'out/mugs', mugFile(s)), omitBackground: true });
    await p.close(); console.log('✓ mug', s);
  }
  fs.mkdirSync(path.join(dir, 'export'), { recursive: true });
  for (const l of items) {
    const p = await b.newPage({ viewport: { width: 2000, height: 2000 } });
    await p.goto(url('listing.html') + '?id=' + l.id);
    await p.waitForSelector('body[data-ready="1"]', { timeout: 30000 });
    const f = path.join(dir, 'export', `weihnachtstasse-${String(l.id).padStart(2, '0')}.jpg`);
    await p.locator('#img').screenshot({ path: f, type: 'jpeg', quality: 92 });
    await p.close(); console.log('✓', path.relative(dir, f));
  }
  if (!only.length) {
    fs.mkdirSync(path.join(dir, 'druckdateien'), { recursive: true });
    for (const d of ['winterwald', 'plaetzchen', 'rentier'])
      await druck(b, d, 'Lena', '2026', path.join(dir, 'druckdateien', `BEISPIEL_${d}_Lena_2026.png`));
    await druck(b, 'wunschtext', 'Dein/Wunschtext', '2026', path.join(dir, 'druckdateien', 'BEISPIEL_wunschtext_Dein-Wunschtext.png'));
  }
  await b.close();
})();
