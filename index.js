const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Rota GET simples
app.get('/hello', (req, res) => {
  res.send('Hello World');
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});