const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Говорим, что статику берём из папки public
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title></title>
        <!-- Подключаем CSS -->
        <link rel="stylesheet" href="/style.css">
      </head>
      <body>
        <h1>Node.js!</h1>
        <p>Это CSS.</p>
      </body>
    </html>
  `);
});

app.listen(PORT, () => console.log(`Сервер на http://localhost:${PORT}`));
