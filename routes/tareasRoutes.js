const express = require('express');
const router = express.Router();
const { getTareas, createTarea, completarTarea, deleteTarea, editarTarea } = require('../controllers/tareasController');

// Importamos el candado de seguridad
const { verificarApiKey } = require('../middlewares/authMiddleware');

// ==========================================
// RUTAS PÚBLICAS (No requieren llave)
// ==========================================
router.get('/', getTareas);

// ==========================================
// RUTAS PROTEGIDAS (Requieren llave)
// ==========================================
router.post('/', verificarApiKey, createTarea);
router.put('/:id', verificarApiKey, completarTarea);
router.patch('/:id', verificarApiKey, editarTarea);
router.delete('/:id', verificarApiKey, deleteTarea);

module.exports = router;