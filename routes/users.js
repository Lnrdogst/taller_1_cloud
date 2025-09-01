const express = require('express');
const router = express.Router();
const dbModule = require('../db');

// Helper to run a query with Promise
function runQuery(sql, params = []) {
  const db = dbModule.getDBConnection();
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      db.close();
      if (err) return reject(err);
      resolve(this);
    });
  });
}

function allQuery(sql, params = []) {
  const db = dbModule.getDBConnection();
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      db.close();
      if (err) return reject(err);
      resolve(rows);
    });
  });
}

function getQuery(sql, params = []) {
  const db = dbModule.getDBConnection();
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      db.close();
      if (err) return reject(err);
      resolve(row);
    });
  });
}

// CREATE
router.post('/', async (req, res) => {
  const { nombre, email } = req.body;
  if (!nombre || !email) return res.status(400).json({ error: 'nombre y email son requeridos' });

  try {
    const result = await runQuery('INSERT INTO usuarios (nombre, email) VALUES (?, ?)', [nombre, email]);
    res.status(201).json({ id: result.lastID, nombre, email });
  } catch (err) {
    if (err && err.code === 'SQLITE_CONSTRAINT') {
      return res.status(409).json({ error: 'Email ya existe' });
    }
    res.status(500).json({ error: 'Error al crear usuario' });
  }
});

// READ all
router.get('/', async (req, res) => {
  try {
    const rows = await allQuery('SELECT id, nombre, email FROM usuarios');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener usuarios' });
  }
});

// READ one
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const row = await getQuery('SELECT id, nombre, email FROM usuarios WHERE id = ?', [id]);
    if (!row) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener usuario' });
  }
});

// UPDATE
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { nombre, email } = req.body;
  if (!nombre || !email) return res.status(400).json({ error: 'nombre y email son requeridos' });

  try {
    const result = await runQuery('UPDATE usuarios SET nombre = ?, email = ? WHERE id = ?', [nombre, email, id]);
    if (result.changes === 0) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json({ id: Number(id), nombre, email });
  } catch (err) {
    if (err && err.code === 'SQLITE_CONSTRAINT') {
      return res.status(409).json({ error: 'Email ya existe' });
    }
    res.status(500).json({ error: 'Error al actualizar usuario' });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await runQuery('DELETE FROM usuarios WHERE id = ?', [id]);
    if (result.changes === 0) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json({ deletedId: Number(id) });
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar usuario' });
  }
});

module.exports = router;
