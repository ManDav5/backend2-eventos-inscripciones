# Plataforma de Eventos e Inscripciones - Backend II
Base arquitectónica inicial y modular para la API REST de la plataforma de gestión de eventos e inscripciones, desarrollada en Node.js y Express con persistencia en MongoDB Atlas.
Este repositorio es un trabajo en desarrollo y posteriormente presentará una estructura con más capas y código más complejo.
---
## 🛠️ Tecnologías y dependencias
- **Node.js** (v20+)
- **Express** (Framework HTTP y ruteo modular)
- **Mongoose** (ODM para conexión y modelado en MongoDB Atlas)
- **Bcrypt** (Librería de Hashing de contraseñas de usuarios)
---
## 📁 Estructura del proyecto
El proyecto sigue una arquitectura en capas con separación de responsabilidades:
```text
├── src/
│   ├── config/             # Configuración de variables de entorno y base de datos
│   │   ├── database.config.js
│   │   └── env.config.js
│   ├── controllers/        # Controladores (manejo de req / res)
│   │   ├── events.controller.js
│   │   └── sessions.controller.js
│   ├── dao/                # Data Access Objects (acceso directo a la base de datos)
│   │   ├── events.dao.js
│   │   └── users.dao.js
│   ├── middlewares/        # Middlewares de aplicación y validación
│   │   ├── errorHandler.middleware.js
│   ├── models/             # Esquemas y modelos de Mongoose
│   │   ├── event.model.js
│   │   └── user.model.js
│   ├── repositories/       # Capa de repositorios
│   │   ├── events.repository.js
│   │   └── sessions.repository.js
│   ├── routes/             # Definición de rutas y routers modulares
│   │   ├── events.router.js
│   │   └── sessions.router.js
│   ├── services/           # Lógica de negocio
│   │   ├── events.service.js
│   │   └── sessions.service.js
│   ├── utils/           # funciones utilitarias re utilizables
│   ├── app.js              # Configuración y middlewares de Express
│   └── server.js           # Punto de entrada, conexión a BD y arranque del servidor
├── .env.example            # Plantilla de variables de entorno requeridas
├── package.json
└── README.md
```
---

## ⚙️ Configuración del entorno

1. Clonar el repositorio e instalar las dependencias:
```bash
npm install
```

2. Crear un archivo `.env` en la raíz tomando como base `.env.example`:
```env
PORT=8080
MONGO_URI=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority
```

## 🚀 Ejecución

Modo desarrollo:
```bash
npm run dev
```

Modo producción:
```bash
npm start # Modo aún no habilitado, pero se mantiene para respetar la arquitectura profesional.
```

## 🩺 Endpoints de la API

### Endpoints iniciales

- `GET /api/health` -> Chequeo de estado del servidor
- `/api/events` -> Router base de eventos
- `/api/session` -> Router base de sesiones

### Autenticación y Sesiones (`/api/sessions`)
* **POST `/api/sessions/register`**
  * **Descripción:** Registra un nuevo usuario en la plataforma.
  * **Body (JSON):**
    ```json
    {
      "first_name": "Manuel",
      "last_name": "Test",
      "email": "manuel@test.com",
      "password": "password123"
    }
    ```
  * **Respuestas:**
    * `201 Created`: Usuario creado exitosamente.
    * `400 Bad Request`: Faltan campos obligatorios o formato inválido.
    * `409 Conflict`: El email ya se está registrado.
* **POST `/api/sessions/login`**
  * **Descripción:** Inicia sesión, valida credenciales y genera la cookie con JWT.
  * **Body (JSON):**
    ```json
    {
      "email": "manuel@test.com",
      "password": "password123"
    }
    ```
  * **Respuestas:**
    * `200 OK`: Login exitoso (setea cookie `token`).
    * `400/401`: Credenciales inválidas.

### Eventos (`/api/events`)
* **POST `/api/events/createEvent`**
  * **Descripción:** Crea un nuevo evento en la plataforma.
  * **Body (JSON):**
    ```json
    {
      "title": "Nombre del evento",
      "description": "Descripción del evento",
      "date": "2026-12-01",
      "location": "Lugar o enlace",
      "capacity": "Aforo"
    }
    ```
  * **Respuestas:**
    * `201 Created`: Evento registrado exitosamente.
    * `400 Bad Request`: Error en los datos enviados.


