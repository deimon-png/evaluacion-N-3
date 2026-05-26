// middlewares/authMiddleware.js

const API_KEY = 'eval-s12-2024'; // Esta es la llave secreta que pide la prueba

function verificarApiKey(req, res, next) {
    // Leemos el header llamado 'x-api-key'
    const keyRecibida = req.headers['x-api-key'];

    // Si no enviaron llave o es incorrecta, bloqueamos el paso (Status 401)
    if (!keyRecibida || keyRecibida !== API_KEY) {
        return res.status(401).json({
            ok: false,
            error: 'API key inválida o ausente'
        });
    }

    // Si la llave es correcta, lo dejamos pasar al controlador
    next(); 
}

module.exports = { verificarApiKey };