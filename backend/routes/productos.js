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

// OBTENER TODOS LOS PRODUCTOS
router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM productos');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// OBTENER UN PRODUCTO POR ID
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM productos WHERE id = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ error: 'Producto no encontrado' });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// CREAR UN NUEVO PRODUCTO
router.post('/', 
    verificarToken, 
    body('nombre').trim().notEmpty().withMessage('El nombre es obligatorio'),
    body('descripcion').trim(),
    body('categoria').trim(),
    body('etiqueta').trim(),
    validarCampos,
    async (req, res) => {
        try {
            const { nombre, descripcion, categoria, etiqueta, cursos_incluidos } = req.body;
            
            // Convertimos el arreglo de IDs a string JSON
            const cursosString = JSON.stringify(cursos_incluidos || []);

            // Hacemos el INSERT solo con las columnas que existen y estamos usando
            await pool.query(
                'INSERT INTO productos (nombre, descripcion, categoria, etiqueta, cursos_incluidos) VALUES (?, ?, ?, ?, ?)',
                [nombre, descripcion, categoria, etiqueta, cursosString]
            );
            res.json({ mensaje: 'Producto creado exitosamente' });
        } catch (error) {
            // ESTO ES CLAVE: Imprimir el error real en la consola del servidor
            console.error("Error real de TiDB al crear producto:", error);
            res.status(500).json({ error: error.message });
        }
    }
);

// ACTUALIZAR UN PRODUCTO
router.put('/:id', verificarToken, async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, descripcion, categoria, etiqueta, cursos_incluidos } = req.body;
        
        const cursosString = JSON.stringify(cursos_incluidos || []);

        await pool.query(
            'UPDATE productos SET nombre=?, descripcion=?, categoria=?, etiqueta=?, cursos_incluidos=? WHERE id=?',
            [nombre, descripcion, categoria, etiqueta, cursosString, id]
        );
        res.json({ mensaje: 'Producto actualizado' });
    } catch (error) {
        console.error("Error real de TiDB al actualizar producto:", error);
        res.status(500).json({ error: error.message });
    }
});

// ELIMINAR UN PRODUCTO
router.delete('/:id', verificarToken, async (req, res) => {
    try {
        await pool.query('DELETE FROM productos WHERE id=?', [req.params.id]);
        res.json({ mensaje: 'Producto eliminado' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;