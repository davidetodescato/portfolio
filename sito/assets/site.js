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
  // [file, etichetta, winner?]
  const C = {
    incentivi: { t: 'Incentivi statali', n: 'Centro acustico', p: [['011', 'La notizia sul giornale', 1], ['012', 'Giornale, nuova variante'], ['015', 'Come notifica'], ['013', 'La domanda diretta'], ['014', 'Il bonus in cifre'], ['016', 'La scena familiare']] },
    occhiali: { t: 'Occhiali acustici', n: 'Centro ottico', p: [['017', 'La tecnologia sull\u2019oggetto', 1], ['018', 'Senza smartphone, giornale'], ['019', 'Novità 2026, giornale'], ['020', 'Sul comodino'], ['021', 'Il colore come novità'], ['022', 'La voce di un figlio']] },
    invisibile: { t: 'Apparecchio invisibile', n: 'Centro acustico', p: [['023', 'La misura, sul giornale', 1], ['001', 'Sulla punta del dito'], ['007', 'Accanto a una moneta'], ['009', 'La frase di una cliente'], ['010', 'Dove va a finire'], ['024', 'L\u2019orecchio e basta']] },
    nutra: { t: 'Integratori', n: 'Integratori', p: [['005', 'Sveglio. Lucido. Senza caffè.']] },
    cultura: { t: 'Musei, mostre e borghi', n: 'Audioguide', p: [['025', 'Il tempo: pronte in 4 giorni', 1], ['026', 'Il racconto'], ['027', 'Le lingue'], ['028', 'Per gli amministratori'], ['029', 'L\u2019IA scrive l\u2019audioguida'], ['030', 'Zero dispositivi']] },
    bio: { t: 'Webinar «Calore Naturale»', n: 'Case in paglia', p: [['003', 'La prova tecnica'], ['031', 'L\u2019evento'], ['032', 'Il comfort: 19 gradi'], ['033', 'Il dato: 40% in meno'], ['034', 'La landing']] },
    chitarra: { t: 'Corsi di chitarra', n: 'Corsi di chitarra', p: [['004', 'L\u2019offerta'], ['035', 'Il prezzo'], ['036', 'La quantità'], ['037', 'Il risultato in 4 mesi']] },
    medicina: { t: 'Medicina estetica', n: 'Formazione medica', p: [['038', 'La chat tra colleghi'], ['039', 'La domanda'], ['040', 'Il dato: 3 su 10'], ['041', 'La frase del medico'], ['042', 'Il protocollo']] },
    autoTempo: { t: '«Quanto ci metto?»', n: 'Auto e moto usate', p: [['006', 'Moto · le chiavi in mano'], ['043', 'Auto · il garage']] },
    autoFiducia: { t: '«Posso fidarmi?»', n: 'Auto e moto usate', p: [['044', 'Moto · il numero in grande'], ['045', 'Auto · la schermata']] },
    autoPerdita: { t: '«Quanto tempo perdo?»', n: 'Auto e moto usate', p: [['046', 'Moto · in viaggio'], ['047', 'Auto · la citazione']] },
  };
  // un telefono = una o più campagne
  const FEEDS = {
    udito: ['incentivi', 'occhiali', 'invisibile'],
    formazione: ['chitarra', 'medicina'],
    auto: ['autoTempo', 'autoFiducia', 'autoPerdita'],
  };
  const root = document.body.dataset.root || '';
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  document.querySelectorAll('[data-feed]').forEach((el) => {
    const keys = FEEDS[el.dataset.feed] || [el.dataset.feed];
    const many = keys.length > 1;
    let k = 0;
    const body = keys.map((key) => {
      const c = C[key];
      return (many ? `<p class="grp">${esc(c.t)}</p>` : '') + c.p.map(([f, l, w]) => {
        k++;
        return `<article class="post"><header><i>${esc(c.n[0])}</i><span>${esc(c.n)}<small>Sponsorizzato</small></span></header><img loading="lazy" src="${root}img/${f}.jpg" alt="${esc(l)}"><footer><em>${esc(l)}</em>${w ? '<span class="win">Winner</span>' : ''}</footer></article>`;
      }).join('');
    }).join('');
    const name = many ? 'Creative' : C[keys[0]].t;
    el.innerHTML = `<div class="phone"><div class="scr" tabindex="0" role="region" aria-label="${esc(name)}: ${k} creative, scorri per vederle"><div class="bar"><span>9:41</span><span>${k} ${k === 1 ? 'creativa' : 'creative'}</span></div>${body}</div></div>` + (k > 1 ? '<p class="hint">Scorri dentro il telefono ↕</p>' : '');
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
