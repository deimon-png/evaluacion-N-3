// script.js - Cliente para conectar con el backend
const API_URL = 'http://localhost:3000/tareas';

// Elementos del DOM
const listaTareas = document.getElementById('listaTareas');
const nuevaTareaInput = document.getElementById('nuevaTarea');
const btnAgregar = document.getElementById('btnAgregar');
const mensajeErrorDiv = document.getElementById('mensajeError');

// Mostrar mensajes de error
function mostrarError(mensaje) {
    mensajeErrorDiv.textContent = mensaje;
    mensajeErrorDiv.style.display = 'block';
    setTimeout(() => {
        mensajeErrorDiv.style.display = 'none';
    }, 3000);
}

// Cargar tareas desde el backend
// Cargar tareas desde el backend
async function cargarTareas() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error(`Error del servidor: ${response.status}`);
        
        // Ahora guardamos la respuesta como "data" (un objeto completo)
        const data = await response.json();
        
        // Le pasamos a la maqueta SOLO la parte que contiene el arreglo de tareas (data.tareas)
        // Agregamos "|| data" por si acaso el backend devuelve el arreglo directo
        renderizarTareas(data.tareas || data);
        
    } catch (error) {
        mostrarError('Error al cargar tareas: ' + error.message);
    }
}

// Renderizar tareas en la maqueta
function renderizarTareas(tareas) {
    if (!tareas || tareas.length === 0) {
        listaTareas.innerHTML = '<li class="cargando">No hay tareas. ¡Agrega una!</li>';
        return;
    }

    listaTareas.innerHTML = '';
    tareas.forEach(tarea => {
        const li = document.createElement('li');
        li.className = tarea.completada ? 'completada' : '';
        li.dataset.id = tarea.id;

   li.innerHTML = `
    <span class="texto-tarea">${escapeHTML(tarea.descripcion)}</span>
    <div class="acciones">
        <button class="btn-editar">✏️ Editar</button>
        ${!tarea.completada ? '<button class="btn-completar">✓ Completar</button>' : ''}
        <button class="btn-eliminar">🗑 Eliminar</button>
    </div>
`;

        // Evento completar
        const btnCompletar = li.querySelector('.btn-completar');
        if (btnCompletar) {
            btnCompletar.addEventListener('click', () => completarTarea(tarea.id));
        }
        const btnEditar = li.querySelector('.btn-editar');
        btnEditar.addEventListener('click', () => editarTarea(tarea.id, tarea.descripcion));

        // Evento eliminar
        li.querySelector('.btn-eliminar').addEventListener('click', () => eliminarTarea(tarea.id));
        listaTareas.appendChild(li);
    });
}

// Agregar nueva tarea
async function agregarTarea() {
    const descripcion = nuevaTareaInput.value.trim();

    // Validación básica (también se valida en backend)
    if (!descripcion) {
        mostrarError('La descripción no puede estar vacía');
        return;
    }
    if (descripcion.length > 100) {
        mostrarError('La descripción no puede tener más de 100 caracteres');
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ descripcion })
        });

        if (!response.ok) {
            const data = await response.json();
            throw new Error(data.error || `Error del servidor: ${response.status}`);
        }

        nuevaTareaInput.value = '';
        await cargarTareas();
    } catch (error) {
        mostrarError('Error al agregar tarea: ' + error.message);
    }
}

// Completar tarea
async function completarTarea(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, { method: 'PUT' });

        if (!response.ok) {
            const data = await response.json();
            throw new Error(data.error || `Error del servidor: ${response.status}`);
        }

        await cargarTareas();
    } catch (error) {
        mostrarError('Error al completar tarea: ' + error.message);
    }
}

// Eliminar tarea
async function eliminarTarea(id) {
    if (!confirm('¿Seguro que deseas eliminar esta tarea?')) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });

        if (!response.ok) {
            const data = await response.json();
            throw new Error(data.error || `Error del servidor: ${response.status}`);
        }

        await cargarTareas();
    } catch (error) {
        mostrarError('Error al eliminar tarea: ' + error.message);
    }
}

// Utilidad para evitar XSS básico
function escapeHTML(str) {
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

// Event Listeners
btnAgregar.addEventListener('click', agregarTarea);
nuevaTareaInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') agregarTarea();
});

// Cargar tareas al iniciar
cargarTareas();

// Editar tarea
async function editarTarea(id, descripcionActual) {
    const nueva = prompt('Editá la tarea:', descripcionActual);
    if (nueva === null) return; // canceló
    if (nueva.trim() === '') {
        mostrarError('La descripción no puede estar vacía');
        return;
    }
    if (nueva.trim().length > 100) {
        mostrarError('La descripción no puede tener más de 100 caracteres');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ descripcion: nueva.trim() })
        });

        if (!response.ok) {
            const data = await response.json();
            throw new Error(data.error || `Error del servidor: ${response.status}`);
        }

        await cargarTareas();
    } catch (error) {
        mostrarError('Error al editar tarea: ' + error.message);
    }
}