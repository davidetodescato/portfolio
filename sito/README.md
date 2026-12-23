# Sito del portfolio (Cloudflare)

Questa cartella è il portfolio nuovo, servito da un Worker Cloudflare chiamato `portfolio`
(configurazione in `wrangler.jsonc`, nella radice del repo). Il portfolio vecchio, nella radice,
resta su GitHub Pages finché il nuovo non è approvato.

- `index.html`: home (apertura, manifesto, numeri, metodo, casi studio, passaggio allo Studio, contatti).
- `casi/<settore>/index.html`: una pagina per caso studio, raggiungibile dal menu «Caso studio reale».
- `assets/site.css`: lo stile di tutte le pagine. `assets/fx.js`: effetti allo scroll e passaggio in pixel.
- `assets/site.js`: menu e telefoni; le creative di ogni campagna sono nella costante `C` (un video si scrive `{ v, img, l }`).
- Home: per togliere o rimettere un caso, aggiungi o togli `hidden` sull'`<article class="card">` in `index.html` e rinumera `--i`.
- `img/`, `video/`: immagini alleggerite e video delle inserzioni.

Prova in locale: `npx wrangler dev` dalla radice del repo, oppure `python3 -m http.server` dentro `sito/`.
