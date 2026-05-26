// Middleware de validación para crear tareas
const validarTarea = (req, res, next) => {
    const { descripcion } = req.body;

    if (!descripcion || descripcion.trim() === '') {
        return res.status(400).json({ error: 'La descripción no puede estar vacía ni tener solo espacios' });
    }

    if (descripcion.trim().length > 100) {
        return res.status(400).json({ error: 'La descripción no puede tener más de 100 caracteres' });
    }

    next();
};

module.exports = { validarTarea };
