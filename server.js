'use strict';

const express = require('express');

const app = express();
const PORT = Number(process.env.PORT) || 3100;

app.disable('x-powered-by');
app.use(express.json({ limit: '10kb' }));

const allowedOrigin = 'https://lilnaaybots.github.io';

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin === allowedOrigin) {
    res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(origin === allowedOrigin ? 204 : 403);
  }
  next();
});

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    name: 'LILNAAYY API',
    status: 'online',
    version: '1.0.0'
  });
});

app.get('/api/status', (req, res) => {
  res.json({
    success: true,
    message: 'LILNAAYY API funcionando'
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Ruta no encontrada'
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log('LILNAAYY API iniciada');
  console.log(`Puerto: ${PORT}`);
});
