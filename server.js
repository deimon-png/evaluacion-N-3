const express = require('express');
const cors = require('cors');
const tareasRoutes = require('./routes/tareasRoutes');
const { loggerMiddleware } = require('./middlewares/loggerMiddleware');

const app = express();
const PORT = 3000;

// Middlewares globales
app.use(cors());
app.use(express.json());
app.use(express.static('public'));
app.use(loggerMiddleware);

// Rutas
app.use('/tareas', tareasRoutes);

// Middleware de manejo de errores (debe ir al final)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Algo salió mal en el servidor' });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log(`Maqueta disponible en http://localhost:${PORT}`);
});
