# Nerdiamo Insieme

## Cartelle
- `*.html`: le pagine (generate da `build.py`)
- `assets/config.js`: nome, logo, colori, font, social, email, categorie, testi
- `assets/data.js`: articoli, recensioni, trailer, uscite, statistiche
- `assets/app.js` struttura e funzioni, `style.css` grafica, `logo.svg` logo

## Pannello redazione (/admin)
1. Crea un repository GitHub `nerdiamo-insieme` e caricaci il contenuto di questa cartella (branch `main`).
2. In `admin/config.yml` sostituisci `TUO-UTENTE`.
3. Su Netlify: Add new project > Import from Git (le impostazioni sono in netlify.toml).
4. Su GitHub: Settings > Developer settings > OAuth Apps > New. Callback URL: `https://api.netlify.com/auth/done`.
5. Su Netlify: Project configuration > Access & security > OAuth > Install provider (GitHub), con Client ID e Secret.
6. Apri `tuosito/admin`: scrivi, salva, pubblica. Il sito si rigenera da solo. Ogni redattore ha bisogno di accesso in scrittura al repository.

## Modifiche a mano
Contenuti in `content/`, impostazioni in `assets/config.js`, poi `pip install -r requirements.txt` e `python3 build.py`.
- Commenti: configura giscus.app e copia i valori in `giscus` (chi commenta deve avere un account GitHub).
- Logo, colori, social, email: `assets/config.js`. Icone app: `assets/icon-192.png` e `icon-512.png`.

## Pubblicare
- Netlify: app.netlify.com/drop, trascina la cartella. Dominio: Domain management.
- Vercel: carica la cartella su GitHub, poi "Add New > Project" (preset Other, nessun build). Dominio: Settings > Domains.
- Sul registrar imposta i record DNS indicati dal servizio.

## Credibilità
Cita le fonti, segnala spoiler e contenuti sponsorizzati, usa solo immagini che hai il diritto di usare, pubblica con regolarità, prepara un media kit con numeri veri.

## Ancora da fare
Versione inglese, account utenti e area community con database, testi legali verificati, statistiche di visita con consenso, app sugli store.
