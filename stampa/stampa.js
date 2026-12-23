// Stampa stampa/portfolio.html in sito/Davide-Todescato-Portfolio-2026.pdf
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1123, height: 794 }, colorScheme: 'dark', reducedMotion: 'reduce' });
  await p.goto('file://' + path.join(__dirname, 'portfolio.html'), { waitUntil: 'networkidle' });
  await p.evaluate(async () => {
    document.querySelectorAll('.show img').forEach((i) => { i.src = '../sito/' + i.getAttribute('src'); });
    document.querySelectorAll('img[loading=lazy]').forEach((i) => { i.loading = 'eager'; });
    document.querySelectorAll('.bar .t').forEach((t) => { t.textContent = '9:41'; });
    document.querySelectorAll('video[poster]').forEach((v) => {
      const i = document.createElement('img'); i.src = v.poster; i.className = 'poster'; i.style.cssText = 'display:block;width:100%';
      v.replaceWith(i);
    });
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; })));
  });
  await p.waitForTimeout(500);
  const out = process.argv[2] || path.join(__dirname, '..', 'sito', 'Davide-Todescato-Portfolio-2026.pdf');
  await p.pdf({ path: out, width: '297mm', height: '210mm', printBackground: true, preferCSSPageSize: true });
  if (process.argv[3]) { // anteprime: una immagine per pagina
    const n = await p.evaluate(() => document.querySelectorAll('.pg').length);
    for (let i = 0; i < n; i++) { await p.evaluate((i) => document.querySelectorAll('.pg')[i].scrollIntoView(), i); await p.screenshot({ path: `${process.argv[3]}-${String(i + 1).padStart(2, '0')}.jpg`, quality: 70 }); }
  }
  await b.close();
})();
