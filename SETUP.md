# Configuración Inicial del Proyecto

## Pasos para levantar el proyecto

### 1. Configurar variables de entorno

Crea un archivo `.env` en cada servicio basándote en los `.env.example`:

#### service-auth/.env
```env
PORT=3001
MONGODB_URI=mongodb://localhost:27017/biblioteca-auth
JWT_SECRET=your-secret-key-change-this-in-production
```

#### service-events/.env
```env
PORT=3002
MONGODB_URI=mongodb://localhost:27017/biblioteca-eventos
JWT_SECRET=your-secret-key-change-this-in-production
```

#### service-registrations/.env
```env
PORT=3003
MONGODB_URI=mongodb://localhost:27017/biblioteca-registrations
JWT_SECRET=your-secret-key-change-this-in-production
AUTH_SERVICE_URL=http://localhost:3001
EVENTS_SERVICE_URL=http://localhost:3002
```

#### frontend/.env
```env
VITE_AUTH_SERVICE_URL=http://localhost:3001
VITE_EVENTS_SERVICE_URL=http://localhost:3002
VITE_REGISTRATIONS_SERVICE_URL=http://localhost:3003
```

### 2. Asegurar que MongoDB esté corriendo

```bash
# En Windows con MongoDB instalado localmente
# MongoDB debería estar corriendo en el puerto 27017
```

### 3. Instalar dependencias y levantar servicios

#### Service Auth
```bash
cd service-auth
pnpm install
pnpm dev
```

#### Service Events
```bash
cd service-events
pnpm install
pnpm dev
```

#### Service Registrations
```bash
cd service-registrations
pnpm install
pnpm dev
```

#### Frontend
```bash
cd frontend
pnpm install
pnpm dev
```

### 4. Verificar que los servicios están funcionando

- Service Auth: http://localhost:3001/health
- Service Eventos: http://localhost:3002/health
- Service Registrations: http://localhost:3003/health
- Frontend: http://localhost:5173 (o el puerto que indique Vite)

## Endpoints Funcionales (Sprint 1)

### Service Auth
- `POST /auth/register` - Registro de usuarios
- `POST /auth/login` - Inicio de sesión (devuelve JWT)
- `GET /health` - Health check

### Service Eventos
- `GET /events` - Listar todos los eventos (público)
- `GET /events/:id` - Obtener evento por ID (público)
- `POST /events` - Crear evento (requiere JWT)
- `PUT /events/:id` - Actualizar evento (requiere JWT)
- `DELETE /events/:id` - Eliminar evento (requiere JWT)
- `GET /health` - Health check

### Service Registrations
- `POST /registrations` - Crear inscripción (requiere JWT)
- `DELETE /registrations/:id` - Cancelar inscripción (requiere JWT)
- `GET /events/available` - Eventos con cupos disponibles (requiere JWT)
- `GET /events/full` - Eventos con cupo completo (requiere JWT)
- `GET /events/summary` - Resumen de ocupación de eventos (requiere JWT)
- `GET /health` - Health check

### Frontend
- `/register` - Página de registro
- `/login` - Página de inicio de sesión
- `/` - Home (protegido, requiere autenticación)

## Notas Importantes

- Todos los servicios usan pnpm como gestor de paquetes
- Cada servicio es independiente y puede levantarse por separado
- Los JWT se almacenan en localStorage del frontend
- Las contraseñas se hashean con bcrypt antes de guardar en MongoDB
- MongoDB debe estar corriendo en localhost:27017
