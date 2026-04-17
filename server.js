const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '2mb' }));

// Stockage en mémoire (persisté dans une variable globale)
// Sur Render free tier, se remet à zéro au redémarrage
// → le prof doit pousser les données après chaque démarrage
let store = {};

// Clé secrète pour écriture (définie en variable d'environnement sur Render)
const WRITE_KEY = process.env.WRITE_KEY || 'changeme';

// ── LECTURE (public, pour les élèves) ──
app.get('/data', (req, res) => {
  res.json(store);
});

// ── ÉCRITURE (protégée par clé, pour le prof) ──
app.post('/data', (req, res) => {
  const key = req.headers['x-write-key'];
  if (key !== WRITE_KEY) {
    return res.status(403).json({ error: 'Clé incorrecte' });
  }
  store = req.body;
  res.json({ ok: true });
});

// ── PING ──
app.get('/ping', (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Proxy démarré sur port', PORT));
