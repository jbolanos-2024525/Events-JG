# Biblioteca App - Sistema de Gestión de Eventos

Monorepo para la gestión digital de eventos, inscripciones de asistentes y control de cupos en tiempo real.

## Estructura del Proyecto

```
biblioteca-app/
├── frontend/              # Aplicación React (consumidor de servicios)
├── service-auth/          # Servicio de autenticación (JWT)
├── service-events/       # Servicio A: Gestión de eventos
├── service-registrations/ # Servicio B: Inscripciones y cupos
├── README.md
└── .gitignore
```

## Stack Tecnológico

- **Frontend**: React + Tailwind CSS + Axios
- **Backend**: Node.js + Express
- **Base de datos**: MongoDB (Mongoose)
- **Autenticación**: JWT (JSON Web Tokens)
- **Hash de contraseñas**: bcrypt
- **Gestor de paquetes**: pnpm

## Servicios

### service-auth
- Registro de usuarios
- Inicio de sesión
- Emisión y validación de JWT
- Endpoints: `POST /auth/register`, `POST /auth/login`

### service-events
- CRUD de eventos
- Gestión de capacidad
- Endpoints: `GET /events`, `GET /events/:id`, `POST /events`, `PUT /events/:id`, `DELETE /events/:id`

### service-registrations
- Registro de asistentes
- Cancelación de inscripciones
- Control de cupos
- Endpoints: `POST /registrations`, `DELETE /registrations/:id`, `GET /events/available`, `GET /events/full`, `GET /events/summary`

### frontend
- Interfaz React para consumir todos los servicios
- Manejo de JWT en cliente
- Páginas: Registro, Login, Eventos, Inscripciones

## Instalación y Ejecución

Cada servicio puede levantarse de forma independiente:

```bash
# Frontend
cd frontend
pnpm install
pnpm dev

# Service Auth
cd service-auth
pnpm install
pnpm dev

# Service Events
cd service-events
pnpm install
pnpm dev

# Service Registrations
cd service-registrations
pnpm install
pnpm dev
```

## Variables de Entorno

Cada servicio requiere su propio archivo `.env` (ver `.env.example` en cada servicio):

- **service-auth**: `PORT`, `MONGODB_URI`, `JWT_SECRET`
- **service-events**: `PORT`, `MONGODB_URI`
- **service-registrations**: `PORT`, `MONGODB_URI`, `AUTH_SERVICE_URL`, `EVENTS_SERVICE_URL`
- **frontend**: `VITE_AUTH_SERVICE_URL`, `VITE_EVENTS_SERVICE_URL`, `VITE_REGISTRATIONS_SERVICE_URL`
