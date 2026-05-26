# Gestor de Tareas Colaborativas

Backend REST API con Node.js + Express integrado con frontend estático.

## Integrantes
- (completar con nombres del equipo)

## Requisitos
- Node.js v18+
- npm

## Instalación

```bash
npm install
```

## Ejecución

```bash
# Producción
npm start

# Desarrollo (con nodemon)
npm run dev
```

El servidor queda disponible en: `http://localhost:3000`

---

## Estructura del proyecto

```
proyecto-gestor-tareas/
├── package.json
├── server.js
├── routes/
│   └── tareasRoutes.js
├── controllers/
│   └── tareasController.js
├── middlewares/
│   ├── loggerMiddleware.js
│   └── validationMiddleware.js
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── README.md
```

---

## Endpoints REST

| Método | Ruta           | Descripción                  | Código éxito |
|--------|----------------|------------------------------|--------------|
| GET    | /tareas        | Listar todas las tareas      | 200          |
| POST   | /tareas        | Crear nueva tarea            | 201          |
| PUT    | /tareas/:id    | Marcar tarea como completada | 200          |
| DELETE | /tareas/:id    | Eliminar tarea               | 200          |

### Ejemplos con curl / Postman

**GET /tareas**
```
GET http://localhost:3000/tareas
```

**POST /tareas**
```
POST http://localhost:3000/tareas
Content-Type: application/json

{ "descripcion": "Nueva tarea de prueba" }
```

**PUT /tareas/1**
```
PUT http://localhost:3000/tareas/1
```

**DELETE /tareas/1**
```
DELETE http://localhost:3000/tareas/1
```

---

## Validaciones

- La descripción no puede estar vacía ni contener solo espacios.
- La descripción no puede superar los 100 caracteres.
- Si la tarea no existe, se retorna `404`.
- Errores del servidor retornan `500` con mensaje descriptivo.

## Middlewares

- **loggerMiddleware**: registra en consola el método y ruta de cada request.
- **validationMiddleware**: valida el body antes de crear una tarea.
