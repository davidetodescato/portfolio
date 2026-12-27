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
  // giorno / notte: la scelta resta salvata su questo browser
  const mode = top.querySelector('.mode');
  const setMode = (day) => {
    document.documentElement.dataset.theme = day ? 'day' : '';
    if (!day) delete document.documentElement.dataset.theme;
    mode.setAttribute('aria-label', day ? 'Passa alla versione notte' : 'Passa alla versione giorno');
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', day ? '#f4ede2' : '#1b1411');
  };
  if (mode) {
    setMode(document.documentElement.dataset.theme === 'day');
    mode.addEventListener('click', () => {
      const day = document.documentElement.dataset.theme !== 'day';
      setMode(day);
      try { localStorage.setItem('tema', day ? 'day' : 'night'); } catch (e) {}
    });
  }
  // un link del menu chiude il pannello da telefono
  top.querySelectorAll('.menu a').forEach((a) => a.addEventListener('click', () => {
    top.classList.remove('open'); burger.setAttribute('aria-expanded', false); document.body.style.overflow = '';
  }));

  // ---------- le creative, per campagna ----------
  // [file, etichetta, winner?] oppure { v: video, img: copertina, l: etichetta } per un video verticale
  const C = {
    incentivi: { t: 'Incentivi statali', n: 'Centro acustico', p: [['011', 'La notizia sul giornale'], ['012', 'Giornale, nuova variante'], ['015', 'Come notifica'], ['013', 'La domanda diretta'], ['014', 'Il bonus in cifre'], ['016', 'La scena familiare']] },
    occhiali: { t: 'Occhiali acustici', n: 'Centro ottico', p: [['017', 'La tecnologia sull\u2019oggetto', 1], ['018', 'Senza smartphone, giornale'], ['019', 'Novità 2026, giornale'], ['020', 'Sul comodino'], ['021', 'Il colore come novità'], ['022', 'La voce di un figlio']] },
    invisibile: { t: 'Apparecchio invisibile', n: 'Centro acustico', p: [['023', 'La misura, sul giornale', 1], ['054', 'In mano, al 100%'], ['001', 'Sulla punta del dito'], ['007', 'Accanto a una moneta'], ['009', 'La frase di una cliente'], ['010', 'Dove va a finire'], ['024', 'L\u2019orecchio e basta']] },
    nutra: { t: 'Integratori', n: 'Integratori', p: [{ v: 'l-autorita', img: '050', l: 'Autorità · 74 s' }, ['005', 'Sveglio. Lucido. Senza caffè.'], { v: 'i-sensi', img: '051', l: 'Leva sensoriale · 68 s' }] },
    cultura: { t: 'Musei, mostre e borghi', n: 'Audioguide', p: [['053', 'La domanda al responsabile', 1], ['025', 'Il tempo: pronte in 4 giorni'], ['026', 'Il racconto'], ['029', 'L\u2019IA scrive l\u2019audioguida'], ['030', 'Zero dispositivi'], ['027', 'Le lingue'], ['028', 'Per gli amministratori']] },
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
  // icone disegnate qui (niente loghi o icone di app vere)
  const SVG = {
    sig: '<svg viewBox="0 0 18 12" aria-hidden="true"><rect x="0" y="8" width="3" height="4" rx=".8"/><rect x="5" y="5.5" width="3" height="6.5" rx=".8"/><rect x="10" y="3" width="3" height="9" rx=".8"/><rect x="15" y="0" width="3" height="12" rx=".8"/></svg>',
    wifi: '<svg viewBox="0 0 16 12" aria-hidden="true"><path d="M8 2.3c2.4 0 4.5.9 6.1 2.4L15.4 3.3A10.5 10.5 0 0 0 8 .3 10.5 10.5 0 0 0 .6 3.3l1.3 1.4A8.7 8.7 0 0 1 8 2.3z"/><path d="M8 5.8c1.4 0 2.7.5 3.7 1.4l1.3-1.4A7.3 7.3 0 0 0 8 3.9a7.3 7.3 0 0 0-5 1.9l1.3 1.4A5.4 5.4 0 0 1 8 5.8z"/><path d="M8 9.1c.7 0 1.3.3 1.8.7L8 11.7 6.2 9.8c.5-.4 1.1-.7 1.8-.7z"/></svg>',
    bat: '<svg class="bt" viewBox="0 0 28 13" aria-hidden="true"><rect x=".5" y=".5" width="24" height="12" rx="3.8" fill="none" stroke="currentColor" stroke-opacity=".4"/><rect x="2.5" y="2.5" width="17" height="8" rx="2"/><path d="M26 4.4v4.2a2.2 2.2 0 0 0 0-4.2z" fill-opacity=".45"/></svg>',
    chev: '<svg viewBox="0 0 8 13" aria-hidden="true"><path d="M1.5 1.5 6.5 6.5 1.5 11.5"/></svg>',
    acts: '<div class="acts" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 20.5S3.5 15.3 3.5 9.2A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 8.5 2.6c0 6.1-8.5 11.3-8.5 11.3z"/></svg><svg viewBox="0 0 24 24"><path d="M20.5 11.6a8.4 8.4 0 0 1-12.3 7.4L3.5 20.5l1.5-4.6a8.4 8.4 0 1 1 15.5-4.3z"/></svg><svg viewBox="0 0 24 24"><path d="M14 4.5 21 11.5 14 18.5"/><path d="M21 11.5H10a6.5 6.5 0 0 0-6.5 6.5v1.5"/></svg></div>',
  };
  const bar = () => `<div class="bar"><span class="t">9:41</span><i class="island" aria-hidden="true"></i><span class="ic">${SVG.sig}${SVG.wifi}${SVG.bat}</span></div>`;
  // un post: intestazione, creatività, invito all'azione, azioni, didascalia
  const post = (n, sub, src, alt, l, w, attrs = '') => `<article class="post"${attrs}><header><i class="av" aria-hidden="true">${esc(n[0])}</i><span><b>${esc(n)}</b><small>${esc(sub)}</small></span><i class="more" aria-hidden="true">···</i></header><img loading="lazy" src="${src}" alt="${esc(alt)}"><div class="cta"><span>Scopri di più</span>${SVG.chev}</div>${SVG.acts}<p class="cap"><b>${esc(n)}</b> ${esc(l)}${w ? '<span class="win">Winner</span>' : ''}</p></article>`;
  document.querySelectorAll('[data-feed]').forEach((el) => {
    const keys = FEEDS[el.dataset.feed] || [el.dataset.feed];
    const many = keys.length > 1;
    let k = 0;
    const body = keys.map((key) => {
      const c = C[key];
      return (many ? `<section class="cg"><p class="grp">${esc(c.t)}</p>` : '<section class="cg">') + c.p.map((it) => {
        k++;
        if (!Array.isArray(it)) {
          return `<article class="post vid"><video muted loop playsinline preload="none" poster="${root}img/${it.img}.jpg" data-src="${root}video/${it.v}.mp4" aria-label="${esc(it.l)}"></video><button class="snd" type="button" aria-pressed="false">Audio</button><div class="ov"><b>${esc(c.n)}</b><small>Sponsorizzato</small><em>${esc(it.l)}</em></div>${SVG.acts}</article>`;
        }
        const [f, l, w] = it;
        return post(c.n, 'Sponsorizzato', `${root}img/${f}.jpg`, l, l, w);
      }).join('') + '</section>';
    }).join('');
    const name = many ? 'Creative' : C[keys[0]].t;
    el.innerHTML = (k > 1 ? `<p class="hint"><i class="led" aria-hidden="true"></i>Scrolla per vedere tutte le ${k} creatività <span class="arr" aria-hidden="true">↓</span></p>` : '') + `<div class="phone"><div class="scr" tabindex="0" role="region" aria-label="${esc(name)}: ${k} creative, scorri per vederle">${bar()}${body}</div></div>`;
  });

  // ---------- il riquadro accanto al telefono: una nota per creatività, cambia con lo scroll ----------
  // file immagine: { h: tipo di hook, q: frase letta nella creatività, d: la scelta strategica, r: risultato (solo se c'è) }
  const NOTE = {
    '011': { h: 'La notizia', q: 'Udito, finalmente gli aiuti: nuovi incentivi disponibili per chi soffre di ipoacusia', d: 'L’incentivo arriva come un fatto, prima che come un’offerta. Chi legge scopre che esiste e subito dopo trova l’invito a verificare se lo riguarda.', r: '636 lead · 11,40 € a lead' },
    '012': { h: 'La notizia', q: 'Udito, incentivi statali fino a 1.500 € per gli apparecchi acustici', d: 'La stessa notizia per chi scorre in fretta: la cifra in giallo dice quanto vale prima ancora di leggere il titolo intero.' },
    '015': { h: 'La notifica', q: 'Apparecchi acustici GRATIS', d: 'Per chi dà un’occhiata e passa oltre. Tre parole dicono cosa c’è e quanto costa, il pulsante dice cosa fare.' },
    '013': { h: 'La domanda diretta', q: 'Hai diritto al Bonus Udito?', d: 'È la domanda che chi guarda si sta già facendo, scritta in grande. Per avere la risposta deve verificare.', r: '31 lead · 5,41 € a lead' },
    '014': { h: 'Lo specchio', q: 'Bonus Udito: scopri se ne hai diritto', d: 'Una signora in cucina con il telefono in mano: chi guarda l’inserzione è nella stessa situazione, e può fare lo stesso gesto.' },
    '016': { h: 'La scena familiare', q: 'Incentivi statali fino a 1.500 €', d: 'Parla anche a figli e nipoti. Mostra una tavola in cui il nonno segue la conversazione e ride con gli altri.' },
    '017': { h: 'La tecnologia sull’oggetto', q: 'Microfoni e Altoparlanti Integrati nei Nuovi Occhiali Acustici', d: 'A vederli sembrano occhiali normali. Le linee indicano dove sono i microfoni e gli altoparlanti, così si capisce cosa fanno prima ancora di leggere il titolo.', r: '80 lead · 13,87 € a lead' },
    '018': { h: 'La notizia', q: 'Gli Occhiali per Sentire ora funzionano anche senza smartphone', d: 'Per chi pensa di dover usare anche un’app. Il titolo toglie quel dubbio, la riga sotto risponde sulla batteria.', r: '106 lead · 9,76 € a lead, in un altro gruppo di inserzioni' },
    '019': { h: 'Il lancio', q: 'Novità 2026: Presentati i Nuovi Occhiali Acustici', d: 'Chi non li ha mai visti li scopre come una novità, su una pagina di giornale. La foto li mostra già indossati.', r: '70 lead · 14,94 € a lead' },
    '020': { h: 'L’uso quotidiano', q: 'Oltre 10 ore di autonomia, per tutta la giornata', d: 'Gli occhiali sono sul comodino, in carica accanto a un anello. Li mostro come un oggetto di tutti i giorni, che si toglie la sera e si rimette la mattina.', r: '12 lead · 10,18 € a lead' },
    '021': { h: 'Il colore', q: 'Nuovi Occhiali Acustici', d: 'Un paio di occhiali si sceglie anche per come sta. In primo piano c’è la montatura rossa, e le onde ai lati ricordano che servono a sentire.', r: '14 lead · 12,81 € a lead' },
    '022': { h: 'La voce di un figlio', q: 'Mio padre non ha mai avuto bisogno dell’apparecchio acustico, ma questi occhiali gli hanno migliorato la vita', d: 'Parla anche ai figli, e dice subito per chi sono: per chi non ha bisogno di un apparecchio acustico.', r: '11 lead · 15,44 € a lead' },
    '023': { h: 'La misura', q: 'Udito, finalmente la svolta: un dispositivo di 12 mm, più piccolo di una moneta', d: '«Invisibile» è una promessa, 12 millimetri sono un dato. Il paragone è con una moneta, che chi legge può prendere in mano subito.', r: '105 lead · 16,68 € a lead' },
    '054': { h: 'In mano', q: 'Apparecchio acustico invisibile al 100% (quando indossato)', d: 'Tenuto tra due dita, l’apparecchio fa vedere da solo quanto è piccolo. La precisazione «quando indossato» sta accanto alla promessa.', r: '37 lead · 24,18 € a lead' },
    '001': { h: 'Sulla punta del dito', q: 'Invisibile. Davvero.', d: 'Un dito e il cielo, nient’altro. La proporzione si capisce a colpo d’occhio, senza numeri.' },
    '007': { h: 'Il confronto', q: 'Ecco quanto è piccolo', d: 'La stessa misura della winner, questa volta fotografata: due euro accanto all’apparecchio.' },
    '009': { h: 'La prova sociale', q: 'Al ristorante nessuno l’ha notato', d: 'Il dubbio riguarda gli altri: se ne accorgono? La scena è una cena in mezzo alla gente, e la freccia indica un orecchio in cui non si vede nulla.' },
    '010': { h: 'La spiegazione', q: 'Ma dove va a finire?', d: 'È la domanda che viene dopo «invisibile». Il disegno risponde: nel canale uditivo, vicino al timpano.' },
    '024': { h: 'La dimostrazione', q: 'Apparecchio acustico invisibile (quando indossato)', d: 'La freccia indica l’orecchio, da vicino. Chi guarda cerca l’apparecchio e non lo trova.' },
    '053': { h: 'La domanda al responsabile', q: 'Sei il responsabile di un Museo?', d: 'Chi dirige un museo capisce dalla prima riga che si parla di lui. Subito sotto trova due cose di cui risponde: l’esperienza dei visitatori e le entrate.', r: '43 lead · 21,57 € a lead' },
    '025': { h: 'Il tempo', q: 'Audioguide pronte in 4 giorni', d: 'Per chi rimanda perché immagina un lavoro lungo. I giorni sono già nel titolo, prima ancora di spiegare il prodotto.', r: '18 lead · 25,51 € a lead' },
    '026': { h: 'Il racconto', q: 'Fai rivivere i personaggi del tuo museo', d: 'Il curatore conosce già la storia di quel ritratto, il visitatore no. La dama esce dalla cornice e la racconta lei.' },
    '029': { h: 'Chi scrive i testi', q: 'A partire dal tuo catalogo, l’IA scrive l’audioguida smart per ogni opera', d: 'Il curatore parte da un catalogo che ha già. Sotto trova anche tempi, lingue e costi.' },
    '030': { h: 'Un pensiero in meno', q: 'Per la tua mostra, zero dispositivi da ricaricare', d: 'La curatrice è in mezzo all’allestimento, tra casse e quadri da appendere. Le tolgo una cosa da gestire: i contenuti vanno sul telefono dei visitatori.' },
    '027': { h: 'Il contrasto', q: 'Il tuo borgo parla solo italiano. I turisti no.', d: 'L’amministratore riconosce la sua piazza e il problema dei turisti stranieri. Subito sotto trova la soluzione: 47 lingue.' },
    '028': { h: 'L’orgoglio', q: 'Il borgo ha storie millenarie da raccontare', d: 'Parto da quello che il borgo ha già. La chiesa in piazza è la stessa sullo schermo: si capisce a cosa serve l’audioguida senza spiegarlo.' },
  };
  document.querySelectorAll('[data-note]').forEach((box) => {
    const key = box.dataset.note, items = C[key].p;
    const scr = box.closest('.camp, .pg')?.querySelector(`[data-feed="${key}"] .scr`);
    if (!scr) return;
    box.innerHTML = items.map(([f], i) => {
      const n = NOTE[f];
      return `<div class="nt${i ? '' : ' on'}"><p class="nt-h"><b>${esc(n.h)}</b><span>${i + 1} di ${items.length}</span></p><p class="nt-q">«${esc(n.q)}»</p><p class="nt-d">${esc(n.d)}</p>${n.r ? `<p class="nt-r">${esc(n.r)}</p>` : ''}</div>`;
    }).join('');
    const notes = [...box.children], posts = [...scr.querySelectorAll('.post')];
    let now = 0;
    const upd = () => {
      const y = scr.scrollTop, y0 = posts[0].offsetTop;
      const end = y + scr.clientHeight >= scr.scrollHeight - 4;
      const i = end ? posts.length - 1 : posts.reduce((b, p, k) => (Math.abs(p.offsetTop - y0 - y) < Math.abs(posts[b].offsetTop - y0 - y) ? k : b), 0);
      if (i === now) return;
      notes[now].classList.remove('on'); notes[i].classList.add('on'); now = i;
    };
    scr.addEventListener('scroll', upd, { passive: true });
    // le immagini arrivano dopo e spostano le creatività: si ricontrolla a ogni caricamento
    posts.forEach((p) => p.querySelector('img')?.addEventListener('load', upd));
  });

  // ---------- apertura: una creatività per progetto, nel mezzo iPhone che si scorre a mano ----------
  const show = document.querySelector('.show');
  if (show) {
    const S = [
      ['Udito', 'casi/udito/', 'Centro acustico', '001', 'Apparecchio acustico invisibile', 'Sulla punta del dito'],
      ['Auto e moto', 'casi/auto-moto/', 'Auto e moto usate', '006', 'Vendi la tua moto e incassi subito', 'Le chiavi in mano'],
      ['Bioedilizia', 'casi/bioedilizia/', 'Case in paglia', '003', 'Webinar «Calore Naturale», la prova con la termocamera', 'La prova tecnica'],
    ];
    const lab = (i) => `${S[i][0]} · ${i + 1} di ${S.length}`;
    const scr = show.querySelector('.scr');
    scr.innerHTML = bar() + '<div class="track">' + S.map((s, i) => post(s[2], 'Sponsorizzato', `img/${s[3]}.jpg`, s[4], s[5], 0, ` data-lab="${esc(lab(i))}" data-href="${s[1]}"`)).join('') + '</div>';
    const slides = [...scr.querySelectorAll('.post')];
    const tag = show.querySelector('.show-lab'), go = show.querySelector('.show-go');
    const [up, down] = show.querySelectorAll('.show-btn');
    const top0 = () => slides[0].offsetTop;
    const cur = () => slides.reduce((b, s, i) => (Math.abs(s.offsetTop - top0() - scr.scrollTop) < Math.abs(slides[b].offsetTop - top0() - scr.scrollTop) ? i : b), 0);
    const upd = () => {
      const i = cur(); tag.textContent = slides[i].dataset.lab; go.href = slides[i].dataset.href;
      up.disabled = i === 0; down.disabled = i === slides.length - 1;
    };
    upd();
    scr.addEventListener('scroll', upd, { passive: true });
    const to = (i) => scr.scrollTo({ top: slides[i].offsetTop - top0(), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    up.addEventListener('click', () => to(Math.max(0, cur() - 1)));
    down.addEventListener('click', () => to(Math.min(slides.length - 1, cur() + 1)));
    // trascinamento col mouse, come col dito
    let y0 = null, s0 = 0;
    scr.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.button) return; y0 = e.clientY; s0 = scr.scrollTop; scr.classList.add('drag'); scr.setPointerCapture(e.pointerId); });
    scr.addEventListener('pointermove', (e) => { if (y0 !== null) scr.scrollTop = s0 - (e.clientY - y0); });
    const end = () => { if (y0 === null) return; y0 = null; scr.classList.remove('drag'); to(cur()); };
    scr.addEventListener('pointerup', end); scr.addEventListener('pointercancel', end);
  }

  // ---------- l'ora nei telefoni è quella vera di chi guarda ----------
  const clock = () => {
    const t = new Date().toLocaleTimeString('it-IT', { hour: 'numeric', minute: '2-digit' });
    document.querySelectorAll('.bar .t').forEach((s) => { s.textContent = t; });
  };
  clock(); setInterval(clock, 20000);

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
