// Portfolio: menu, telefoni con le creative, manifesto e piccoli effetti della home.
{
  // ---------- menu ----------
  const top = document.querySelector('.top');
  const burger = top.querySelector('.burger');
  burger.addEventListener('click', () => {
    const open = top.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  top.querySelectorAll('.has-drop').forEach((li) => {
    const btn = li.querySelector('button');
    btn.addEventListener('click', () => {
      const open = li.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
    li.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { li.classList.remove('open'); btn.setAttribute('aria-expanded', false); btn.focus(); }
    });
  });
  document.addEventListener('click', (e) => {
    top.querySelectorAll('.has-drop.open').forEach((li) => {
      if (!li.contains(e.target) && matchMedia('(min-width:861px)').matches) { li.classList.remove('open'); li.querySelector('button').setAttribute('aria-expanded', false); }
    });
  });
  // un link del menu chiude il pannello da telefono
  top.querySelectorAll('.menu a').forEach((a) => a.addEventListener('click', () => {
    top.classList.remove('open'); burger.setAttribute('aria-expanded', false); document.body.style.overflow = '';
  }));

  // ---------- le creative, per campagna ----------
  // [file, etichetta, winner?] oppure { v: video, img: copertina, l: etichetta } per un video verticale
  const C = {
    incentivi: { t: 'Incentivi statali', n: 'Centro acustico', p: [['011', 'La notizia sul giornale', 1], ['012', 'Giornale, nuova variante'], ['015', 'Come notifica'], ['013', 'La domanda diretta'], ['014', 'Il bonus in cifre'], ['016', 'La scena familiare']] },
    occhiali: { t: 'Occhiali acustici', n: 'Centro ottico', p: [['017', 'La tecnologia sull\u2019oggetto', 1], ['018', 'Senza smartphone, giornale'], ['019', 'Novità 2026, giornale'], ['020', 'Sul comodino'], ['021', 'Il colore come novità'], ['022', 'La voce di un figlio']] },
    invisibile: { t: 'Apparecchio invisibile', n: 'Centro acustico', p: [['023', 'La misura, sul giornale', 1], ['001', 'Sulla punta del dito'], ['007', 'Accanto a una moneta'], ['009', 'La frase di una cliente'], ['010', 'Dove va a finire'], ['024', 'L\u2019orecchio e basta']] },
    nutra: { t: 'Integratori', n: 'Integratori', p: [{ v: 'l-autorita', img: '050', l: 'Autorità · 74 s' }, ['005', 'Sveglio. Lucido. Senza caffè.'], { v: 'i-sensi', img: '051', l: 'Leva sensoriale · 68 s' }] },
    cultura: { t: 'Musei, mostre e borghi', n: 'Audioguide', p: [['025', 'Il tempo: pronte in 4 giorni', 1], ['026', 'Il racconto'], ['027', 'Le lingue'], ['028', 'Per gli amministratori'], ['029', 'L\u2019IA scrive l\u2019audioguida'], ['030', 'Zero dispositivi']] },
    bio: { t: 'Webinar «Calore Naturale»', n: 'Case in paglia', p: [['003', 'La prova tecnica'], ['031', 'L\u2019evento'], ['032', 'Il comfort: 19 gradi'], ['033', 'Il dato: 40% in meno'], ['034', 'La landing']] },
    chitarra: { t: 'Corsi di chitarra', n: 'Corsi di chitarra', p: [['004', 'L\u2019offerta'], ['035', 'Il prezzo'], ['036', 'La quantità'], ['037', 'Il risultato in 4 mesi']] },
    medicina: { t: 'Medicina estetica', n: 'Formazione medica', p: [['038', 'La chat tra colleghi'], ['039', 'La domanda'], ['040', 'Il dato: 3 su 10'], ['041', 'La frase del medico'], ['042', 'Il protocollo']] },
    autoTempo: { t: '«Quanto ci metto?»', n: 'Auto e moto usate', p: [['006', 'Moto · le chiavi in mano'], ['043', 'Auto · il garage']] },
    autoFiducia: { t: '«Posso fidarmi?»', n: 'Auto e moto usate', p: [['044', 'Moto · il numero in grande'], ['045', 'Auto · la schermata']] },
    autoPerdita: { t: '«Quanto tempo perdo?»', n: 'Auto e moto usate', p: [['046', 'Moto · in viaggio'], ['047', 'Auto · la citazione']] },
    autoVideo: { t: 'Video verticali', n: 'Auto e moto usate', p: [{ v: 'la-perdita', img: 'p-la-perdita', l: 'La perdita · 23 s' }, { v: 'l-incubo', img: 'p-l-incubo', l: 'L\u2019incubo · 42 s' }] },
  };
  // un telefono = una o più campagne
  const FEEDS = {
    udito: ['incentivi', 'occhiali', 'invisibile'],
    formazione: ['chitarra', 'medicina'],
    auto: ['autoTempo', 'autoFiducia', 'autoPerdita', 'autoVideo'],
  };
  const root = document.body.dataset.root || '';
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  document.querySelectorAll('[data-feed]').forEach((el) => {
    const keys = FEEDS[el.dataset.feed] || [el.dataset.feed];
    const many = keys.length > 1;
    let k = 0;
    const body = keys.map((key) => {
      const c = C[key];
      return (many ? `<section class="cg"><p class="grp">${esc(c.t)}</p>` : '<section class="cg">') + c.p.map((it) => {
        k++;
        if (!Array.isArray(it)) {
          return `<article class="post vid"><video muted loop playsinline preload="none" poster="${root}img/${it.img}.jpg" data-src="${root}video/${it.v}.mp4" aria-label="${esc(it.l)}"></video><button class="snd" type="button" aria-pressed="false">Audio</button><div class="ov"><b>${esc(c.n)}</b><small>Sponsorizzato</small><em>${esc(it.l)}</em></div><div class="acts" aria-hidden="true"><i>♥</i><i>💬</i><i>➤</i></div></article>`;
        }
        const [f, l, w] = it;
        return `<article class="post"><header><i>${esc(c.n[0])}</i><span>${esc(c.n)}<small>Sponsorizzato</small></span></header><img loading="lazy" src="${root}img/${f}.jpg" alt="${esc(l)}"><footer><em>${esc(l)}</em>${w ? '<span class="win">Winner</span>' : ''}</footer></article>`;
      }).join('') + '</section>';
    }).join('');
    const name = many ? 'Creative' : C[keys[0]].t;
    el.innerHTML = (k > 1 ? '<p class="hint"><i class="led" aria-hidden="true"></i>Scrolla per vedere tutte le creatività <span class="arr" aria-hidden="true">↓</span></p>' : '') + `<div class="phone"><div class="scr" tabindex="0" role="region" aria-label="${esc(name)}: ${k} creative, scorri per vederle"><div class="bar"><span>9:41</span><i class="island" aria-hidden="true"></i><span>${k} ${k === 1 ? 'creativa' : 'creative'}</span></div>${body}</div></div>`;
  });

  // ---------- apertura: il mezzo iPhone si scorre a mano (rotella, trascinamento, dito, tastini) ----------
  const show = document.querySelector('.show');
  if (show) {
    const scr = show.querySelector('.scr');
    const slides = [...show.querySelectorAll('.track > .post')];
    const lab = show.querySelector('.show-lab'), go = show.querySelector('.show-go');
    const top0 = () => slides[0].offsetTop;
    const cur = () => slides.reduce((b, s, k) => (Math.abs(s.offsetTop - top0() - scr.scrollTop) < Math.abs(slides[b].offsetTop - top0() - scr.scrollTop) ? k : b), 0);
    const upd = () => { const s = slides[cur()]; lab.textContent = s.dataset.lab; go.href = s.dataset.href; };
    scr.addEventListener('scroll', upd, { passive: true });
    show.querySelectorAll('.show-btn').forEach((b) => b.addEventListener('click', () => {
      const n = Math.max(0, Math.min(slides.length - 1, cur() + Number(b.dataset.dir)));
      scr.scrollTo({ top: slides[n].offsetTop - top0(), behavior: 'smooth' });
    }));
    // trascinamento col mouse, come col dito
    let y0 = null, s0 = 0;
    scr.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; y0 = e.clientY; s0 = scr.scrollTop; scr.classList.add('drag'); scr.setPointerCapture(e.pointerId); });
    scr.addEventListener('pointermove', (e) => { if (y0 !== null) scr.scrollTop = s0 - (e.clientY - y0); });
    const end = () => {
      if (y0 === null) return; y0 = null; scr.classList.remove('drag');
      scr.scrollTo({ top: slides[cur()].offsetTop - top0(), behavior: 'smooth' });
    };
    scr.addEventListener('pointerup', end); scr.addEventListener('pointercancel', end);
  }

  // ---------- «Scrolla»: ogni 3 secondi il feed accenna uno scroll, finché non lo tocchi ----------
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const seen = new Set();
    const ob = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))), { threshold: 0.5 });
    document.querySelectorAll('.ph, .show').forEach((ph) => {
      const scr = ph.querySelector('.scr');
      if (!scr || !ph.querySelector('.hint')) return;
      ob.observe(ph);
      const stop = () => { ph.dataset.touched = '1'; ph.classList.remove('nudge'); };
      scr.addEventListener('pointerdown', stop, { passive: true });
      scr.addEventListener('wheel', stop, { passive: true });
      scr.addEventListener('scroll', () => { if (scr.scrollTop > 20) stop(); }, { passive: true });
    });
    setInterval(() => seen.forEach((ph) => {
      if (ph.dataset.touched || ph.closest('[hidden]')) return;
      ph.classList.remove('nudge'); void ph.offsetWidth; ph.classList.add('nudge');
    }), 3000);
  }

  // ---------- i video nei telefoni: partono muti quando si vedono, il tasto accende l'audio ----------
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const vids = document.querySelectorAll('.post.vid video');
  const play = (v) => { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting && e.intersectionRatio > 0.6 && !calm) play(v);
      else if (!v.paused) v.pause();
    }), { threshold: [0, 0.6, 1] });
    vids.forEach((v) => io.observe(v));
  }
  document.querySelectorAll('.post.vid').forEach((post) => {
    const v = post.querySelector('video'), b = post.querySelector('.snd');
    const toggle = () => {
      const on = v.muted;
      vids.forEach((o) => { if (o !== v) { o.muted = true; o.closest('.post').querySelector('.snd').setAttribute('aria-pressed', 'false'); } });
      v.muted = !on; b.setAttribute('aria-pressed', String(on));
      if (on) play(v);
    };
    b.addEventListener('click', toggle);
    v.addEventListener('click', () => (v.paused ? play(v) : v.pause()));
  });

  // ---------- home: manifesto che si accende ----------
  const m = document.getElementById('mani');
  if (m) {
    const wrapWords = (node) => {
      for (const n of [...node.childNodes]) {
        if (n.nodeType === 3) {
          const f = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((t) => {
            if (!t.trim()) { f.append(t); return; }
            const s = document.createElement('span'); s.className = 'w'; s.textContent = t; f.append(s);
          });
          n.replaceWith(f);
        } else wrapWords(n);
      }
    };
    wrapWords(m);
    m.querySelectorAll('.hl .w').forEach((w) => w.classList.add('hl'));
    const ws = [...m.querySelectorAll('.w')];
    const scene = m.closest('[data-p]');
    fx.on(() => {
      const p = +getComputedStyle(scene).getPropertyValue('--p') || 0;
      const n = Math.round(Math.min(1, p * 1.25) * ws.length);
      ws.forEach((w, i) => w.classList.toggle('on', i < n));
    });
  }

  // ---------- home: le inserzioni seguono un poco il mouse ----------
  const hero = document.querySelector('.hero');
  if (hero && matchMedia('(pointer:fine)').matches) hero.addEventListener('pointermove', (e) => {
    if (fx.calm.matches) return;
    const r = hero.getBoundingClientRect();
    hero.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    hero.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  });
  dispatchEvent(new Event('scroll'));
}
