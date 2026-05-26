// Middleware de logs: registra cada request en consola
const loggerMiddleware = (req, res, next) => {
    const ahora = new Date().toISOString();
    console.log(`[${ahora}] ${req.method} ${req.url}`);
    next();
};

module.exports = { loggerMiddleware };
