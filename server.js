// Semplice server Express per upload e download di file (prototipo)
const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs').promises;
const fsSync = require('fs');
const cors = require('cors');
const mime = require('mime-types');

const UPLOAD_DIR = path.join(__dirname, 'uploads');
if (!fsSync.existsSync(UPLOAD_DIR)) fsSync.mkdirSync(UPLOAD_DIR);

const app = express();
app.use(cors());
app.use(express.json());

// Serve la cartella public (index.html) alla radice
app.use(express.static(path.join(__dirname, 'public')));

// storage con timestamp nel nome per evitare collisioni
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const safeBase = path.basename(file.originalname);
    const timestamp = Date.now();
    const name = `${timestamp}-${safeBase}`;
    cb(null, name);
  }
});

// limiti: 100 MB per file
const upload = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 } // 100 MB
});

// Serve i file pubblicamente: /files/<filename>
app.use('/files', express.static(UPLOAD_DIR));

// Endpoint per upload singolo
app.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Nessun file inviato' });
  const url = `${req.protocol}://${req.get('host')}/files/${encodeURIComponent(req.file.filename)}`;
  res.json({
    filename: req.file.filename,
    originalname: req.file.originalname,
    size: req.file.size,
    url
  });
});

// Lista file (json)
app.get('/files/list', async (req, res) => {
  try {
    const files = await fs.readdir(UPLOAD_DIR);
    const result = await Promise.all(files.map(async (f) => {
      const stat = await fs.stat(path.join(UPLOAD_DIR, f));
      return {
        filename: f,
        size: stat.size,
        url: `${req.protocol}://${req.get('host')}/files/${encodeURIComponent(f)}`,
        uploadedAt: stat.mtime // tempo di ultima modifica
      };
    }));
    result.sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt));
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Errore nel leggere la directory' });
  }
});

// Endpoint opzionale per eliminare (metti auth in produzione!)
app.delete('/files/:filename', async (req, res) => {
  // ATTENZIONE: aggiungi autorizzazione in produzione
  const filename = path.basename(req.params.filename);
  const filePath = path.join(UPLOAD_DIR, filename);
  try {
    await fs.unlink(filePath);
    res.json({ ok: true });
  } catch (err) {
    res.status(404).json({ error: 'File non trovato' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server in ascolto su http://localhost:${PORT}`));
