// Rendert die 10 Produktszenen -> produktbilder/weihnachtstasse-szene-01..10.jpg (2000 × 2000)
// node scenes-export.js [ids…] [--s=1000]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const dir = __dirname, outDir = path.join(dir, 'produktbilder');
const a = process.argv.slice(2), S = +((a.find(x => x.startsWith('--s=')) || '--s=2000').slice(4));
const ids = a.filter(x => /^\d+$/.test(x)).map(Number);
(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const b = await chromium.launch({ args: ['--allow-file-access-from-files', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  for (const id of ids.length ? ids : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) {
    const p = await b.newPage({ viewport: { width: S, height: S } });
    const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
    await p.goto('file://' + path.join(dir, 'scene.html') + `?id=${id}&s=${S}`);
    try { await p.waitForSelector('body[data-ready="1"]', { timeout: 240000 }); }
    catch (e) { console.log('✗', id, errs); await p.close(); continue; }
    const f = path.join(outDir, `weihnachtstasse-szene-${String(id).padStart(2, '0')}.jpg`);
    await p.locator('#out').screenshot({ path: f, type: 'jpeg', quality: 92 });
    await p.close(); console.log('✓', path.relative(dir, f), errs.length ? errs : '');
  }
  await b.close();
})();
