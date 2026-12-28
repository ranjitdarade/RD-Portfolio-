const path = require('path');
const express = require('express');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const PUBLIC_DIR = __dirname;

const ROOT_FILES = new Set(['/index.html', '/styles.css', '/script.js', '/projects.js']);

app.use('/assets', express.static(path.join(PUBLIC_DIR, 'assets'), {
  dotfiles: 'deny'
}));

app.use('/src/assets/images', express.static(path.join(PUBLIC_DIR, 'src/assets/images'), {
  dotfiles: 'deny'
}));

app.get(Array.from(ROOT_FILES), (req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, req.path.slice(1)));
});

app.get('/', (req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

app.use((req, res) => {
  if (req.method === 'GET' || req.method === 'HEAD') {
    return res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
  }
  return res.status(404).json({ error: 'Not found' });
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
