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

| Método | Ruta                   | Descripción                    | Auth requerida |
|--------|------------------------|--------------------------------|----------------|
| GET    | `/tareas`              | Listar todas las tareas        | No             |
| GET    | `/tareas?descripcion=` | Buscar tarea por descripción   | No             |
| POST   | `/tareas`              | Crear nueva tarea              | 🔒 API Key    |
| PUT    | `/tareas/:id`          | Marcar tarea como completada   | 🔒 API Key    |
| PATCH  | `/tareas/:id`          | Editar tarea                   | 🔒 API Key    |
| DELETE | `/tareas/:id`          | Eliminar tarea                 | 🔒 API Key    |

---

## Seguridad

### API Key
Los endpoints de escritura (POST, PUT, PATCH, DELETE) están protegidos y requieren enviar el siguiente header en la petición:
`x-api-key: eval-s12-2024`

Si el cliente no envía este header o es incorrecto, el servidor bloquea el acceso respondiendo con un status `401 Unauthorized`.

### HTTPS
HTTPS (Hypertext Transfer Protocol Secure) es la versión segura del protocolo HTTP, ya que utiliza cifrado TLS/SSL. Su función es encriptar los datos que viajan entre el cliente y el servidor, impidiendo que intermediarios maliciosos puedan leer o modificar la información (ataques Man-in-the-Middle). En un entorno de producción es obligatorio utilizarlo, especialmente para proteger el envío de contraseñas, datos personales y, en el caso de nuestra API, para evitar que alguien intercepte nuestra API Key.

## Middlewares

- **loggerMiddleware**: registra en consola el método y ruta de cada request.
- **validationMiddleware**: valida el body antes de crear una tarea.
