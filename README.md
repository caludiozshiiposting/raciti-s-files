# raciti-s-files

Sito per caricare, cercare e scaricare file (prototipo bello e carino).

## Contenuto principale
- server.js: server Express + upload con Multer
- public/: frontend statico (index.html, styles.css)

## Eseguire in locale
1. Clona il repo
2. Installa dipendenze:
   ```bash
   npm install
   ```
3. Avvia:
   ```bash
   npm run dev
   ```
4. Apri nel browser: http://localhost:3000/

## Deploy rapido (Render - consigliato per semplicità)
1. Crea un account su https://render.com e collega il tuo repository GitHub.
2. Crea un nuovo Web Service, branch `main`, puoi usare il comando di avvio `npm start`.
3. Render creerà un URL pubblico (es. https://raciti-s-files.onrender.com) — questo è il link che puoi condividere.

Nota importante: il filesystem locale non è persistente su molte piattaforme free; per conservare i file a lungo termine, usa un servizio di storage come S3 o Supabase Storage e modifica server.js per appoggiare i file lì.

---
