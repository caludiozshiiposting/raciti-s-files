# raciti-s-files

Sito per caricare e scaricare file (prototipo).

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
   oppure
   ```bash
   npm start
   ```
4. Apri http://localhost:3000/

Nota: il server espone:
- POST /upload  -> upload del file (form field `file`)
- GET /files/list -> lista JSON dei file
- GET /files/<filename> -> scarica/apre il file

## Produzione (consigli)
- Non usare il filesystem locale in produzione (molte piattaforme serverless resettano il disco).
- Usa S3, Supabase Storage, Cloudflare R2 o altro storage permanente.
- Aggiungi autenticazione per l'upload e (se necessario) per la cancellazione.
- Limita tipi di file e dimensione, aggiungi scansione antivirus se necessario.
- Usa HTTPS e rate limiting.

## Migrazione a Supabase (rapida)
1. Crea un progetto Supabase.
2. Usa Supabase Storage per caricare i file dal frontend o tramite API del server.
3. Proteggi le rotte di upload con una chiave o token.
