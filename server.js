'use strict';

const express = require('express');

const app = express();
const PORT = Number(process.env.PORT) || 3100;

app.disable('x-powered-by');
app.use(express.json({ limit: '10kb' }));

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
