import express from 'express';
import { pool } from '../db.js';
import { verificarToken } from '../middlewares/authMiddleware.js';
import { body, validationResult } from 'express-validator';

const router = express.Router();

const validarCampos = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errores: errors.array() });
    next();
};


router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM productos');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


router.get('/:id', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM productos WHERE id = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ error: 'Producto no encontrado' });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


router.post('/', 
    verificarToken, 
    body('nombre').trim().notEmpty().withMessage('El nombre es obligatorio'),
    body('descripcion').trim(),
    body('categoria').trim(),
    body('etiqueta').trim(),
    
    body('imagen_url').trim().optional({ checkFalsy: true }).isURL().withMessage('URL de imagen inválida'),
    validarCampos,
    async (req, res) => {
        try {
            const { nombre, descripcion, categoria, etiqueta, imagen_url, cursos_incluidos } = req.body;
            
            const cursosString = JSON.stringify(cursos_incluidos || []);

            await pool.query(
                'INSERT INTO productos (nombre, descripcion, categoria, etiqueta, imagen_url, cursos_incluidos) VALUES (?, ?, ?, ?, ?, ?)',
                [nombre, descripcion, categoria, etiqueta, imagen_url, cursosString]
            );
            res.json({ mensaje: 'Producto creado exitosamente' });
        } catch (error) {
            console.error("Error en BD al crear producto:", error);
            res.status(500).json({ error: error.message });
        }
    }
);

router.put('/:id', verificarToken, async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, descripcion, categoria, etiqueta, imagen_url, cursos_incluidos } = req.body;
        
        const cursosString = JSON.stringify(cursos_incluidos || []);

        await pool.query(
            'UPDATE productos SET nombre=?, descripcion=?, categoria=?, etiqueta=?, imagen_url=?, cursos_incluidos=? WHERE id=?',
            [nombre, descripcion, categoria, etiqueta, imagen_url, cursosString, id]
        );
        res.json({ mensaje: 'Producto actualizado' });
    } catch (error) {
        console.error("Error en BD al actualizar producto:", error);
        res.status(500).json({ error: error.message });
    }
});

router.delete('/:id', verificarToken, async (req, res) => {
    try {
        await pool.query('DELETE FROM productos WHERE id=?', [req.params.id]);
        res.json({ mensaje: 'Producto eliminado' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;