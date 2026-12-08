// Referenzbilder für Google Flow / KI-Bildgeneratoren -> flow/
//   REF_tasse_*.jpg   3D-Tasse frontal auf Weiß (Form, Sprenkel, Tonfuß, Gravur)
//   REF_form_*.jpg    Seiten- und Aufsicht (Henkel, Rand)
//   REF_gravur_*.png  Gravurmotiv schwarz auf Weiß, 3-fach groß (Text buchstabengenau)
// Aufruf: node flowrefs.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const dir = __dirname, out = path.join(dir, 'flow'), url = f => 'file://' + path.join(dir, f);
const ARGS = ['--allow-file-access-from-files', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'];
const MUGS = [
  ['REF_tasse_A_wunschtext', 'wunschtext', 'Dein/Wunschtext', 0, 10],
  ['REF_tasse_B_lieblingsmensch', 'wunschtext', 'Lieblingsmensch', 0, 10],
  ['REF_tasse_C_winterwald', 'winterwald', 'Lena', 0, 10],
  ['REF_tasse_D_plaetzchen', 'plaetzchen', 'Paul', 0, 10],
  ['REF_tasse_E_rentier', 'rentier', 'Mia', 0, 10],
  ['REF_form_seite', 'wunschtext', 'Dein/Wunschtext', -40, 10],
  ['REF_form_aufsicht', 'wunschtext', 'Dein/Wunschtext', -20, 32],
];
const ENG = [['A_wunschtext', 'wunschtext', 'Dein/Wunschtext'], ['B_lieblingsmensch', 'wunschtext', 'Lieblingsmensch'],
  ['C_winterwald', 'winterwald', 'Lena'], ['D_plaetzchen', 'plaetzchen', 'Paul'], ['E_rentier', 'rentier', 'Mia']];
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ARGS });
  for (const [f, d, n, turn, elev] of MUGS) {
    const p = await b.newPage({ viewport: { width: 1600, height: 1600 } });
    await p.goto(url('mug.html') + `?w=1600&h=1600&design=${d}&name=${encodeURIComponent(n)}&turn=${turn}&elev=${elev}`);
    await p.waitForSelector('body[data-ready="1"]', { timeout: 60000 });
    await p.evaluate(() => { document.documentElement.style.background = document.body.style.background = '#fff'; });
    await p.screenshot({ path: path.join(out, f + '.jpg'), type: 'jpeg', quality: 92 });
    await p.close(); console.log('✓', f);
  }
  for (const [f, d, n] of ENG) {
    const p = await b.newPage({ viewport: { width: 591, height: 520 }, deviceScaleFactor: 3 });
    await p.goto(url('print.html') + `?design=${d}&name=${encodeURIComponent(n)}&year=2026`);
    await p.waitForSelector('body[data-ready="1"]');
    await p.evaluate(() => { document.documentElement.style.background = document.body.style.background = '#fff'; });
    await p.locator('#out').screenshot({ path: path.join(out, 'REF_gravur_' + f + '.png') });
    await p.close(); console.log('✓ gravur', f);
  }
  await b.close();
})();
