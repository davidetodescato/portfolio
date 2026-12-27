#!/usr/bin/env python3
"""Genera stampa/portfolio.html (il PDF del portfolio) dai testi e dalle creatività del sito.
Uso: python3 stampa/genera.py && node stampa/stampa.js  → sito/Davide-Todescato-Portfolio-2026.pdf"""
import os, re, html
R = os.path.dirname(os.path.abspath(__file__))
S = os.path.join(R, '..', 'sito')
SITE = 'https://portfolio.davidetodescato.workers.dev'
read = lambda p: open(os.path.join(S, p), encoding='utf-8').read()
sp = lambda t: re.sub(r'\s+', ' ', t).strip()

def num(m):
    v = float(m.group('v')); dec = int(m.group('dec') or 0)
    s = f'{v:,.{dec}f}'.replace(',', 'X').replace('.', ',').replace('X', '.')
    return f'{m.group("pre") or ""}{s}{m.group("suf") or ""}'
def counts(t):
    pat = re.compile(r'<b data-count="(?P<v>[\d.]+)"(?: data-dec="(?P<dec>\d)")?(?: data-pre="(?P<pre>[^"]*)")?(?: data-suf="(?P<suf>[^"]*)")?>0</b>')
    return pat.sub(lambda m: f'<b>{num(m)}</b>', t)

# creatività per campagna, lette da site.js
JS = read('assets/site.js')
C = {}
for key, body in re.findall(r"^\s{4}(\w+): \{ t: .*?p: \[(.*)\] \},$", JS, re.M):
    items = []
    for f, l, w in re.findall(r"\['(\d+)', '((?:[^'\\]|\\.)*)'(?:, (1))?\]", body):
        items.append((f, l.encode().decode('unicode_escape').encode('latin1').decode('utf-8') if '\\u' not in l else l.encode().decode('unicode_escape'), bool(w)))
    C[key] = items

def case(slug):
    s = read(f'casi/{slug}/index.html')
    m = sp(s[s.index('<main'):s.index('</main>')])
    hero = re.search(r'<section class="case-hero wrap">(.*?)</section>', m).group(1)
    h1 = re.search(r'<h1>(.*?)</h1>', hero).group(1)
    lede = re.search(r'<p class="lede">(.*?)</p>', hero).group(1)
    camps = re.search(r'(<div class="camps">.*?</div></div>)', hero)
    secs = []
    for txt, rest in re.findall(r'<div class="txt">(.*?)</div>\s*(<div class="ph" data-feed="\w+"></div>|<div></div>)', m):
        feed = re.search(r'data-feed="(\w+)"', rest)
        secs.append((counts(txt), feed.group(1) if feed else None))
    return dict(h1=h1, lede=lede, camps=counts(camps.group(1)) if camps else '', secs=secs)

def thumbs(key, skip=1, n=6):
    out = []
    for f, l, w in C[key][skip:skip + n]:
        out.append(f'<figure><img src="../sito/img/{f}.jpg" alt=""><figcaption>{html.escape(l)}{" <em>Winner</em>" if w else ""}</figcaption></figure>')
    return f'<div class="thumbs">{"".join(out)}</div>' if out else ''

def ph(feed, pw=None):
    st = f' style="--pw:{pw}px"' if pw else ''
    return f'<div class="ph"{st} data-feed="{feed}"></div>'

pages = []
def page(cls, sec, body, link=None):
    n = len(pages) + 1
    foot = f'<a class="online" href="{SITE}/{link or ""}">{"Guarda il caso online" if link else "Versione interattiva"} → {SITE.replace("https://", "")}/{link or ""}</a>'
    pages.append(f'''<section class="pg {cls}" id="p{n}">
<header class="ph-top"><span>Davide Todescato · Portfolio 2026</span><span>{sec} <b>{n:02d}</b></span></header>
{body}
<footer class="ph-foot"><a href="#p1">↑ Indice</a>{foot}</footer>
</section>''')

home = sp(read('index.html'))
mani = re.search(r'<p id="mani">(.*?)</p> <small>(.*?)</small>', home)
nums = counts(re.search(r'<section class="nums"> <div class="wrap">(.*?)</div> </section>', home).group(1))
qs = re.search(r'(<div class="qs".*?</div> </div>)', home).group(1)
how = re.search(r'(<div class="how">.*?</div> </div>)', home).group(1)
kpi = re.search(r'(<div class="kpi".*?</div>)', home).group(1)
studio = re.search(r'<div class="in"><div class="wrap"> <div> (.*?) <a class="btn"', home).group(1)
contact = re.sub(r'\s*<a href="[^"]*\.pdf"[^>]*>.*?</a>', '', re.search(r'<div class="links">(.*?)</div>', home).group(1))

INDEX = [('Chi sono e il metodo', 2), ('Udito · tre campagne', 3), ('Audioguide · cultura B2B', 6), ('Bioedilizia · webinar', 7),
         ('Formazione · chitarra e medicina', 8), ('Auto e moto usate', 9), ('Video ads · nutraceutica e auto', 10), ('Studio Creazione Immagini', 11), ('Contatti', 12)]

# 1 · copertina
page('cover', 'Portfolio', f'''<div class="cv-l">
<h1>Davide<br><span>Todescato</span></h1>
<p class="role">Creative strategist · AI optimization</p>
<p class="claim">Creo le inserzioni che <b>ti fermano nel feed</b>, e le giudico da quanti contatti portano.</p>
<ol class="idx">{"".join(f'<li><a href="#p{p}"><span>{p:02d}</span>{t}</a></li>' for t, p in INDEX)}</ol>
<p class="ct">{contact}</p>
</div>
<aside class="show"><div class="show-top"><span class="show-lab">Udito · 1 di 3</span><a class="show-go" href="{SITE}/casi/udito/">Guarda il caso →</a></div>
<div class="phone show-phone"><div class="scr"></div></div>
<div class="show-ctl"><button class="show-btn"></button><button class="show-btn"></button></div></aside>''')

# 2 · chi sono e metodo
page('about', 'Chi sono e il metodo', f'''<div class="ab-l"><p class="big">{mani.group(1)}</p><p class="sm">{mani.group(2)}</p>
<div class="nums">{nums}</div></div>
<div class="ab-r"><p class="label">Prima di ogni creatività</p>{qs}{how}{kpi}</div>''')

# 3-5 · udito
u = case('udito')
# il caso raccontato a passi: testata, angle con la nota della winner, risultati
def racconto(slug):
    s = sp(read(f'casi/{slug}/index.html'))
    return (re.search(r'<div class="rc-testa">(.*?)</div></div></div>', s).group(1) + '</div></div>'
            + re.search(r'<div class="rc-fine">(<div class="vs".*?</div>)', s).group(1)
            + re.search(r'(<div class="poi">.*?</div>)', s).group(1))
for i, (txt, feed) in enumerate(u['secs']):
    if feed == 'incentivi':
        page('case racc', f'Salute dell’udito · {i + 1} di 3', f'<div class="tx"><p class="kick">Salute dell’udito</p>{racconto("udito")}</div>{ph(feed)}<div class="side">{txt}{thumbs(feed)}</div>', 'casi/udito/')
        continue
    page('case', f'Salute dell’udito · {i + 1} di 3', f'<div class="tx"><p class="kick">Salute dell’udito</p>{txt}</div>{ph(feed)}{thumbs(feed)}', 'casi/udito/')

# 6 · audioguide
a = case('audioguide'); txt, feed = a['secs'][0]
page('case racc sei', 'Audioguide', f'<div class="tx"><p class="kick">Cultura e turismo</p>{racconto("audioguide")}</div>{ph(feed)}<div class="side">{txt}{thumbs(feed)}</div>', 'casi/audioguide/')

# 7 · bioedilizia
b = case('bioedilizia'); (t1, f1), (t2, _) = b['secs'][0], b['secs'][1]
page('case bio', 'Bioedilizia', f'<div class="tx"><p class="kick">Case in legno e paglia</p>{t1}</div>{ph(f1)}<div class="side">{b["camps"]}{t2}</div>', 'casi/bioedilizia/')

# 8 · formazione
f = case('formazione')
page('duo', 'Formazione', f'<div class="intro"><h2>{f["h1"]}</h2><p>{f["lede"]}</p></div>' + ''.join(f'<div class="half"><div class="tx">{t}</div>{ph(fd, 250)}</div>' for t, fd in f['secs']), 'casi/formazione/')

# 9 · auto e moto
am = case('auto-moto'); t, _ = am['secs'][0]
steps = re.search(r'<ol class="steps">(.*?)</ol>', t).group(1)
heads = re.findall(r'<li><div><b>(.*?)</b><span>(.*?)</span></div></li>', steps)
page('trio', 'Auto e moto usate', f'<div class="intro"><p class="kick">B2C · Meta Ads · cliente riservato</p><h2>{am["h1"]}</h2>{re.search(r'<p class="chiave">.*?</p>', t).group(0)}<p>{am["lede"]}</p></div>' +
     ''.join(f'<div class="col"><p class="q">{q}</p><p class="qa">{s}</p>{ph(k, 212)}</div>' for (q, s), k in zip(heads, ['autoTempo', 'autoFiducia', 'autoPerdita'])), 'casi/auto-moto/')

# 10 · video
n = case('nutraceutica'); tn, _ = n['secs'][0]
tn = re.sub(r'<p>I due video sono dentro il telefono.*?</p>', '', tn)
page('vid', 'Video ads', f'''<div class="tx"><p class="kick">Video ads · script e montaggio</p><h2>Un hook diverso per ogni leva psicologica.</h2>
<p class="label">Nutraceutica · integratori</p>{re.sub(r'<p class="label">.*?</p><h2>.*?</h2>', '', tn)}
<p class="label">Auto e moto usate</p><p>Due video verticali da 23 e 42 secondi sugli stessi dubbi delle statiche: <b>la perdita</b> di soldi e <b>l’incubo</b> della vendita.</p>
<p class="note">I video si guardano con l’audio nella versione online.</p></div>{ph('nutra', 250)}{ph('autoVideo', 250)}''', 'casi/nutraceutica/')

# 11 · studio
page('studio', 'Studio Creazione Immagini', f'<div class="tx">{counts(studio)}<a class="pill" href="https://davidetodescato.github.io/studio-creazione-immagini/">Entra nella bottega →</a></div><img class="shot" src="../sito/img/052.jpg" alt="">')

# 12 · contatti
page('end', 'Contatti', f'<h2>Scriviamo la <span>prossima creatività.</span></h2><div class="links">{contact}<a href="{SITE}/">{SITE.replace("https://", "")}</a></div>')

out = f'''<!DOCTYPE html>
<html lang="it"><head><meta charset="utf-8"><title>Portfolio Davide Todescato 2026</title>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&amp;display=swap" rel="stylesheet">
<link rel="stylesheet" href="../sito/assets/site.css"><link rel="stylesheet" href="stampa.css">
</head><body data-root="../sito/">
<header class="top" hidden><button class="burger"></button></header>
{"".join(pages)}
<script src="../sito/assets/site.js"></script>
</body></html>'''
open(os.path.join(R, 'portfolio.html'), 'w', encoding='utf-8').write(out)
print(len(pages), 'pagine;', {k: len(v) for k, v in C.items()})
