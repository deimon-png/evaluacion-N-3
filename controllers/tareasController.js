// Base de datos temporal en memoria
let tareas = [
    { id: 1, descripcion: 'Aprender Node.js y Express', completada: false },
    { id: 2, descripcion: 'Integrar backend con maqueta', completada: false },
    { id: 3, descripcion: 'Probar endpoints con Postman', completada: true }
];

let nextId = 4;

const TareasService = require('../services/tareasService');

// GET /tareas - Listar todas las tareas
// GET /tareas - Listar todas las tareas (con filtro opcional)
const getTareas = (req, res) => {
    // Leer el parámetro de búsqueda desde la URL
    const { descripcion } = req.query;

    let tareasFiltradas = tareas; // Empezamos con todas las tareas

    // Aplicar filtro solo si el parámetro viene y no está vacío
    if (descripcion && descripcion.trim() !== '') {
        const busqueda = descripcion.trim().toLowerCase();
        // Filtramos las tareas que contengan el texto buscado
        tareasFiltradas = tareas.filter(t =>
            t.descripcion.toLowerCase().includes(busqueda)
        );
    }

    // Retornamos las tareas (todas o las filtradas)
    res.status(200).json({
        ok: true,
        total: tareasFiltradas.length,
        tareas: tareasFiltradas
    });
};

// POST /tareas - Agregar nueva tarea
// POST /tareas - Agregar nueva tarea
const createTarea = (req, res) => {
    // 1. Validar con el service
    const { valido, error } = TareasService.validarDatos(req.body);
    
    if (!valido) {
        return res.status(400).json({ ok: false, error });
    }

    // 2. Normalizar con el service
    const datosSeguros = TareasService.prepararItem(req.body);

    // 3. Recién ahora pasamos a la "base de datos" (el arreglo temporal)
    const nuevaTarea = {
        id: nextId++,
        descripcion: datosSeguros.descripcion,
        completada: false
    };

    tareas.push(nuevaTarea);
    res.status(201).json({ ok: true, tarea: nuevaTarea });
};

// PUT /tareas/:id - Marcar tarea como completada
const completarTarea = (req, res) => {
    const id = parseInt(req.params.id);
    const tarea = tareas.find(t => t.id === id);

    if (!tarea) {
        return res.status(404).json({ error: `Tarea con id ${id} no encontrada` });
    }

    tarea.completada = true;
    res.status(200).json(tarea);
};

// DELETE /tareas/:id - Eliminar tarea
const deleteTarea = (req, res) => {
    const id = parseInt(req.params.id);
    const index = tareas.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({ error: `Tarea con id ${id} no encontrada` });
    }

    const tareaEliminada = tareas.splice(index, 1)[0];
    res.status(200).json({ mensaje: 'Tarea eliminada correctamente', tarea: tareaEliminada });
};
// PATCH /tareas/:id - Editar descripción de una tarea
const editarTarea = (req, res) => {
    const id = parseInt(req.params.id);
    const { descripcion } = req.body;
    const tarea = tareas.find(t => t.id === id);

    if (!tarea) {
        return res.status(404).json({ error: `Tarea con id ${id} no encontrada` });
    }
    if (!descripcion || descripcion.trim() === '') {
        return res.status(400).json({ error: 'La descripción no puede estar vacía' });
    }
    if (descripcion.trim().length > 100) {
        return res.status(400).json({ error: 'La descripción no puede tener más de 100 caracteres' });
    }

    tarea.descripcion = descripcion.trim();
    res.status(200).json(tarea);
};

module.exports = { getTareas, createTarea, completarTarea, deleteTarea, editarTarea };