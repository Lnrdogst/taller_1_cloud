const express = require('express');
const bodyParser = require('body-parser');
const usersRouter = require('./routes/users');
const db = require('./db');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());

// Mount users routes
app.use('/usuarios', usersRouter);

// Basic health endpoint
app.get('/', (req, res) => {
  res.json({ ok: true, message: 'API REST con Express y SQLite3' });
});

// Start server after DB ensures it's ready
db.initialize()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor escuchando en http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Error inicializando la base de datos:', err);
    process.exit(1);
  });
