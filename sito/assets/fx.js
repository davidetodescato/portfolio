// Effetti condivisi dalle tre bozze: comparsa allo scroll, contatori,
// avanzamento delle scene "appiccicate" e passaggio in pixel verso lo Studio.
{
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  // 2200 → 2.200, 25.51 → 25,51 (in italiano)
  const fmt = (n, d) => { const [i, f] = n.toFixed(d).split('.'); return i.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (f ? ',' + f : ''); };

  // 1. Comparsa: [data-r] riceve .in quando entra nello schermo.
  const seen = new IntersectionObserver((es) => {
    for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
  }, { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('[data-r]').forEach((el) => calm.matches ? el.classList.add('in') : seen.observe(el));

  // 2. Contatori: data-count="2200" data-dec="2" data-pre="" data-suf="+".
  const run = (el) => {
    const to = +el.dataset.count, d = +(el.dataset.dec || 0), pre = el.dataset.pre || '', suf = el.dataset.suf || '';
    if (calm.matches) { el.textContent = pre + fmt(to, d) + suf; return; }
    const t0 = performance.now(), dur = 1400;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - (1 - k) ** 3;
      el.textContent = pre + fmt(to * e, d) + suf;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const counted = new IntersectionObserver((es) => {
    for (const e of es) if (e.isIntersecting) { run(e.target); counted.unobserve(e.target); }
  }, { threshold: 0.6 });
  document.querySelectorAll('[data-count]').forEach((el) => counted.observe(el));

  // 3. Scene: ogni [data-p] riceve --p da 0 a 1 mentre attraversa lo schermo
  //    (0 quando la sua cima tocca la cima dello schermo, 1 quando il fondo tocca il fondo).
  const scenes = [...document.querySelectorAll('[data-p]')];
  const hooks = [];
  window.fx = { on: (f) => hooks.push(f), calm };
  let ticking = false;
  const tick = () => {
    ticking = false;
    const vh = innerHeight;
    for (const s of scenes) {
      const r = s.getBoundingClientRect();
      const span = Math.max(1, r.height - vh);
      const p = calm.matches ? 1 : Math.min(1, Math.max(0, -r.top / span));
      s.style.setProperty('--p', p.toFixed(4));
      s.dataset.step = Math.min(3, Math.floor(p * 4));
    }
    root.style.setProperty('--y', scrollY.toFixed(1));
    hooks.forEach((f) => f());
  };
  const ask = () => { if (!ticking) { ticking = true; requestAnimationFrame(tick); } };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  calm.addEventListener('change', ask);
  tick();

  // 4. Passaggio in pixel: <canvas class="pix" data-colors="#..,#.."> dentro una scena [data-p].
  //    I quadrati si accendono in ordine casuale con --p da 0 a 0,55: il primo colore è il fondo,
//    gli altri colorano solo il fronte che avanza.
  document.querySelectorAll('canvas.pix').forEach((cv) => {
    const scene = cv.closest('[data-p]');
    const cols = (cv.dataset.colors || '#2a2420').split(',');
    const ctx = cv.getContext('2d');
    let cells = [], size = 28, last = -1;
    const build = () => {
      const w = cv.clientWidth, h = cv.clientHeight;
      cv.width = w; cv.height = h; size = w < 600 ? 20 : 28;
      cells = [];
      for (let y = 0; y < h; y += size) for (let x = 0; x < w; x += size) {
        // dal basso verso l'alto, con disordine: il pavimento della bottega sale
        const o = (1 - y / h) * 0.55 + Math.random() * 0.45;
        const c = cols[1 + Math.floor(Math.random() * (cols.length - 1))] || cols[0];
        cells.push({ x, y, o, c });
      }
      last = -1; draw();
    };
    const draw = () => {
      const p = +getComputedStyle(scene).getPropertyValue('--p') || 0;
      const k = Math.min(1, p / 0.55);
      if (Math.abs(k - last) < 0.004) return;
      last = k;
      ctx.clearRect(0, 0, cv.width, cv.height);
      for (const c of cells) if (c.o <= k) {
        // il fronte che avanza è colorato, dietro resta il fondo scuro della bottega
        ctx.fillStyle = k < 1 && c.o > k - 0.12 ? c.c : cols[0];
        ctx.fillRect(c.x, c.y, size, size);
      }
    };
    new ResizeObserver(build).observe(cv);
    fx.on(draw);
  });
}
