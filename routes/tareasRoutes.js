const express = require('express');
const router = express.Router();
const { validarTarea } = require('../middlewares/validationMiddleware');
const { getTareas, createTarea, completarTarea, deleteTarea, editarTarea } = require('../controllers/tareasController');

// PATCH /tareas/:id
router.patch('/:id', editarTarea);
// GET /tareas
router.get('/', getTareas);

// POST /tareas (con middleware de validación)
router.post('/', createTarea);

// PUT /tareas/:id
router.put('/:id', completarTarea);

// DELETE /tareas/:id
router.delete('/:id', deleteTarea);

module.exports = router;
