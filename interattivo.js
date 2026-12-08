// Portfolio interattivo: sezioni a schermo, navigazione e creatività a schermo intero.
(function(){
  const corpo=document.body;
  corpo.insertAdjacentHTML('beforeend',`
<div class="avanz"></div>
<nav class="nav" aria-label="Sezioni">
  <button class="prec" aria-label="Sezione precedente" title="Sezione precedente">↑</button>
  <button class="dove" aria-label="Indice delle sezioni" title="Indice delle sezioni"></button>
  <button class="succ" aria-label="Sezione successiva" title="Sezione successiva">↓</button>
</nav>
<div class="indice" role="menu"></div>
<div class="lb" role="dialog" aria-modal="true" aria-label="Creatività a schermo intero">
  <button class="x" aria-label="Chiudi">Chiudi · Esc</button>
  <button class="pr" aria-label="Precedente">←</button>
  <div class="vista"></div>
  <button class="su" aria-label="Successiva">→</button>
  <div class="cap"></div>
</div>`);

  // sul sito: pulsante per scaricare il PDF (solo se il body ha data-pdf)
  if(document.body.dataset.pdf){
    corpo.insertAdjacentHTML('beforeend',`<a class="scarica" href="${document.body.dataset.pdf}" download>Scarica il PDF ↓</a>`);
  }

  const pagine=[...document.querySelectorAll('section.pag')];
  const n2=i=>String(i+1).padStart(2,'0');

  // in fondo a ogni pagina due soli link, sempre negli stessi punti: l'indice (in copertina) e la sezione successiva
  pagine.forEach((p,i)=>{
    const piede=p.querySelector('.piede'); if(!piede) return;
    const dopo=pagine[i+1];
    piede.innerHTML=`<a class="link" href="#copertina"><span class="fr">↑</span>Indice</a>`+
      (dopo?`<a class="link" href="#${dopo.id}">${n2(i+1)} · ${dopo.dataset.titolo}<span class="fr">→</span></a>`:'<span></span>');
  });

  // ogni pagina A4 dentro una "slide" alta quanto lo schermo, scalata per entrarci
  pagine.forEach(p=>{const s=document.createElement('div');s.className='slide';p.parentNode.insertBefore(s,p);s.appendChild(p);});
  const slide=[...document.querySelectorAll('.slide')];
  const mm=96/25.4, W=297*mm, H=210*mm;
  function scala(){const k=Math.min(innerWidth/W,(innerHeight-24)/H)*0.97;document.documentElement.style.setProperty('--k',k.toFixed(4));}
  scala(); addEventListener('resize',scala);

  // --- navigazione tra le sezioni ---
  const nav=document.querySelector('.nav'), dove=nav.querySelector('.dove'), prec=nav.querySelector('.prec'), succ=nav.querySelector('.succ');
  const indice=document.querySelector('.indice'), avanz=document.querySelector('.avanz');
  let ora=0;
  indice.innerHTML=pagine.map((p,i)=>`<a href="#${p.id}" data-i="${i}"><span>${n2(i)}</span>${p.dataset.titolo}</a>`).join('');
  function vai(i){i=Math.max(0,Math.min(pagine.length-1,i));slide[i].scrollIntoView({behavior:'smooth'});}
  function aggiorna(i){ora=i;const p=pagine[i];
    dove.innerHTML=`<b>${n2(i)}</b><span>—</span><span>${String(pagine.length).padStart(2,'0')}</span><em class="nome">${p.dataset.titolo}</em>`;
    dove.title=p.dataset.titolo+' · apri l’indice';
    prec.disabled=i===0; succ.disabled=i===pagine.length-1;
    avanz.style.width=(i/(pagine.length-1)*100)+'%';
    indice.querySelectorAll('a').forEach((a,k)=>a.classList.toggle('qui',k===i));
    history.replaceState(null,'','#'+p.id);}
  // sezione attuale = quella che occupa il centro dello schermo (vale anche da telefono, dove le sezioni sono più alte dello schermo)
  let rafS=0;
  const trova=()=>{rafS=0;const c=innerHeight/2;const k=slide.findIndex(x=>{const b=x.getBoundingClientRect();return b.top<=c&&b.bottom>c;});if(k>=0&&k!==ora)aggiorna(k);};
  addEventListener('scroll',()=>{if(!rafS)rafS=requestAnimationFrame(trova);},{passive:true});
  prec.onclick=()=>vai(ora-1); succ.onclick=()=>vai(ora+1);
  dove.onclick=e=>{e.stopPropagation();indice.classList.toggle('aperto');};
  indice.onclick=e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();indice.classList.remove('aperto');vai(+a.dataset.i);};
  document.addEventListener('click',e=>{if(!e.target.closest('.indice'))indice.classList.remove('aperto');});
  // i link dentro le pagine scorrono alla sezione senza ricaricare
  document.querySelectorAll('.pag a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();vai(pagine.findIndex(p=>'#'+p.id===a.getAttribute('href')));}));
  // apertura diretta su una sezione (link come ...#occhiali)
  const h=location.hash.slice(1); const iniz=pagine.findIndex(p=>p.id===h);
  if(iniz>0) requestAnimationFrame(()=>slide[iniz].scrollIntoView({behavior:'instant',block:'start'}));
  aggiorna(Math.max(0,iniz));

  // --- schermo intero per creatività e video ---
  const lb=document.querySelector('.lb'), vista=lb.querySelector('.vista'), cap=lb.querySelector('.cap');
  const pr=lb.querySelector('.pr'), su=lb.querySelector('.su');
  let gruppo=[], pos=0;
  document.querySelectorAll('.video img[data-video]').forEach(im=>{const g=document.createElement('span');g.className='gioca';im.parentNode.insertBefore(g,im.nextSibling);});
  function mostra(){const im=gruppo[pos]; const titolo=im.closest('section').dataset.titolo;
    vista.innerHTML = im.dataset.video ? `<video src="${im.dataset.video}" controls autoplay playsinline></video>` : `<img src="${im.src}" alt="">`;
    cap.textContent=`${titolo} · ${pos+1} / ${gruppo.length}`;
    pr.style.visibility=su.style.visibility=gruppo.length>1?'visible':'hidden';}
  function apri(im,grp){gruppo=grp||[...im.closest('section').querySelectorAll('img:not(.no-zoom)')];pos=gruppo.indexOf(im);mostra();lb.classList.add('aperto');}
  function chiudi(){lb.classList.remove('aperto');vista.innerHTML='';}

  // --- telefoni: le inserzioni scorrono da sole, frecce, dito, clic per ingrandire ---
  document.querySelectorAll('.tel').forEach(t=>{
    const tr=t.querySelector('.tel-traccia'), po=[...tr.querySelectorAll('.post')], im=po.map(x=>x.querySelector('img'));
    const g0=t.parentElement.querySelector('.tel-guida');
    // la guida originale resta per la stampa; a schermo se ne usa una copia viva
    let guida=null; if(g0){guida=g0.cloneNode(true);guida.classList.add('solo-schermo');g0.classList.add('solo-stampa');g0.after(guida);}
    const nome=guida&&guida.querySelector('.tel-nome'), inv=guida&&guida.querySelector('.tel-invito');
    if(po.length<2) return;
    t.classList.add('vivo'); im.forEach(x=>x.classList.add('no-zoom'));
    t.insertAdjacentHTML('beforeend','<button class="tel-fr sx" aria-label="Creativa precedente">←</button><button class="tel-fr dx" aria-label="Creativa successiva">→</button>');
    let i=0, timer=null, fermo=false, toccato=false;
    const va=k=>{i=(k+po.length)%po.length;po.forEach((x,n)=>x.classList.toggle('on',n===i));
      if(nome)nome.innerHTML=(po[i].dataset.vince?'<i class="winner">Winner</i>':'')+`${po[i].dataset.angle} · ${i+1} di ${po.length}`;};
    const tocco=()=>{if(!toccato&&inv){toccato=true;inv.classList.add('via');}};
    const parti=()=>{clearInterval(timer);if(!fermo)timer=setInterval(()=>va(i+1),3400);};
    if(inv){inv.textContent=inv.dataset.vivo||'Scorri per vedere le altre →';inv.classList.add('vivo');inv.removeAttribute('href');
      inv.onclick=e=>{e.preventDefault();tocco();va(i+1);parti();};}
    va(0);
    t.querySelector('.sx').onclick=e=>{e.stopPropagation();tocco();va(i-1);parti();};
    t.querySelector('.dx').onclick=e=>{e.stopPropagation();tocco();va(i+1);parti();};
    t.addEventListener('mouseenter',()=>{fermo=true;clearInterval(timer);});
    t.addEventListener('mouseleave',()=>{fermo=false;parti();});
    let x0=null;
    tr.addEventListener('pointerdown',e=>{x0=e.clientX;});
    tr.addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;tocco();
      if(Math.abs(d)>30){va(d<0?i+1:i-1);parti();} else apri(im[i],im);});
    new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)parti();else clearInterval(timer);}),{threshold:.3}).observe(t);
  });
  document.querySelectorAll('section.pag img:not(.no-zoom)').forEach(im=>im.addEventListener('click',()=>apri(im)));
  lb.querySelector('.x').onclick=chiudi;
  pr.onclick=e=>{e.stopPropagation();pos=(pos-1+gruppo.length)%gruppo.length;mostra();};
  su.onclick=e=>{e.stopPropagation();pos=(pos+1)%gruppo.length;mostra();};
  lb.addEventListener('click',e=>{if(e.target===lb||e.target===vista)chiudi();});

  // --- tastiera ---
  addEventListener('keydown',e=>{
    if(lb.classList.contains('aperto')){
      if(e.key==='Escape')chiudi();
      if(e.key==='ArrowRight')su.click();
      if(e.key==='ArrowLeft')pr.click();
      return;}
    if(['ArrowDown','ArrowRight','PageDown',' '].includes(e.key)){e.preventDefault();vai(ora+1);}
    if(['ArrowUp','ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();vai(ora-1);}
    if(e.key==='Home'){e.preventDefault();vai(0);}
    if(e.key==='End'){e.preventDefault();vai(pagine.length-1);}
  });
})();
