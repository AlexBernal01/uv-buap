import express from 'express';
import { pool } from '../db.js';
import { verificarToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM prompts ORDER BY area ASC, categoria ASC, titulo ASC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', verificarToken, async (req, res) => {
  try {
    const { id, area, categoria, titulo, texto } = req.body;
    if (!id || !categoria || !titulo || !texto) {
      return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }
    await pool.query(
      'INSERT INTO prompts (id, area, categoria, titulo, texto) VALUES (?, ?, ?, ?, ?)',
      [id, area || 'profesores', categoria, titulo, texto]
    );
    res.json({ mensaje: 'Prompt creado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id', verificarToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { area, categoria, titulo, texto } = req.body;
    await pool.query(
      'UPDATE prompts SET area=?, categoria=?, titulo=?, texto=? WHERE id=?',
      [area || 'profesores', categoria, titulo, texto, id]
    );
    res.json({ mensaje: 'Prompt actualizado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:id', verificarToken, async (req, res) => {
  try {
    await pool.query('DELETE FROM prompts WHERE id=?', [req.params.id]);
    res.json({ mensaje: 'Prompt eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;