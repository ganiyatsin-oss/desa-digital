const express = require('express');
const path = require('path');
const app = express();

// folder static (css, js, images)
app.use(express.static(path.join(__dirname, 'public')));

// routing halaman
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views/index.html'));
});

app.get('/profil-desa', (req, res) => {
  res.sendFile(path.join(__dirname, 'views/profil-desa.html'));
});

app.get('/berita', (req, res) => {
  res.sendFile(path.join(__dirname, 'views/berita.html'));
});

app.get('/galeri', (req, res) => {
  res.sendFile(path.join(__dirname, 'views/galeri.html'));
});

app.get('/kontak', (req, res) => {
  res.sendFile(path.join(__dirname, 'views/kontak.html'));
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
