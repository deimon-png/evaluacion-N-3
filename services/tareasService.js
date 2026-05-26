// services/tareasService.js

function validarDatos(body) {
    const { descripcion } = body;

    if (!descripcion || descripcion.trim() === '') {
        return { valido: false, error: 'El campo descripcion es requerido y no puede estar vacío' };
    }

    if (descripcion.trim().length > 100) {
        return { valido: false, error: 'La descripción no puede tener más de 100 caracteres' };
    }

    return { valido: true };
}

function prepararItem(body) {
    return {
        // Limpiamos los espacios en blanco al principio y al final
        descripcion: body.descripcion.trim() 
    };
}

module.exports = { validarDatos, prepararItem };