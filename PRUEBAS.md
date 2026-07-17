# Guía de Pruebas - Sprint 2

## Preparación

### 1. Asegurar MongoDB esté corriendo
```bash
# Verificar que MongoDB esté corriendo en el puerto 27017
# En Windows, puedes verificar desde Services.msc o ejecutando:
mongod --version
```

### 2. Configurar variables de entorno
Crea archivos `.env` en cada servicio basándote en los `.env.example`:

**service-auth/.env**
```env
PORT=3001
MONGODB_URI=mongodb://localhost:27017/biblioteca-auth
JWT_SECRET=your-secret-key-change-this-in-production
```

**service-events/.env**
```env
PORT=3002
MONGODB_URI=mongodb://localhost:27017/biblioteca-eventos
JWT_SECRET=your-secret-key-change-this-in-production
```

**service-registrations/.env**
```env
PORT=3003
MONGODB_URI=mongodb://localhost:27017/biblioteca-registrations
JWT_SECRET=your-secret-key-change-this-in-production
AUTH_SERVICE_URL=http://localhost:3001
EVENTS_SERVICE_URL=http://localhost:3002
```

**frontend/.env**
```env
VITE_AUTH_SERVICE_URL=http://localhost:3001
VITE_EVENTS_SERVICE_URL=http://localhost:3002
VITE_REGISTRATIONS_SERVICE_URL=http://localhost:3003
```

### 3. Levantar todos los servicios

Abre 4 terminales diferentes:

**Terminal 1 - Service Auth**
```bash
cd service-auth
pnpm install
pnpm dev
```

**Terminal 2 - Service Events**
```bash
cd service-events
pnpm install
pnpm dev
```

**Terminal 3 - Service Registrations**
```bash
cd service-registrations
pnpm install
pnpm dev
```

**Terminal 4 - Frontend**
```bash
cd frontend
pnpm install
pnpm dev
```

### 4. Verificar health checks
Abre en el navegador:
- http://localhost:3001/health - Service Auth
- http://localhost:3002/health - Service Events
- http://localhost:3003/health - Service Registrations
- http://localhost:5173 - Frontend

---

## Pruebas de Service Auth

### Prueba 1: Registro de usuario
```bash
curl -X POST http://localhost:3001/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Juan Pérez",
    "correo": "juan@example.com",
    "contraseña": "password123"
  }'
```
**Expected**: Usuario creado exitosamente

### Prueba 2: Login (obtener JWT)
```bash
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "correo": "juan@example.com",
    "contraseña": "password123"
  }'
```
**Expected**: JSON con `token` y `user`
**Guardar el token** para las siguientes pruebas (ej: `TOKEN="tu_token_aqui"`)

---

## Pruebas de Service Events (con JWT)

Usa el token obtenido del login en las siguientes pruebas.

### Prueba 3: Crear evento
```bash
curl -X POST http://localhost:3002/events \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_TOKEN" \
  -d '{
    "nombre": "Conferencia de Tecnología",
    "fecha": "2024-12-15",
    "lugar": "Auditorio Principal",
    "capacidad": 100,
    "descripcion": "Conferencia sobre las últimas tendencias en tecnología"
  }'
```
**Expected**: Evento creado con `_id`

### Prueba 4: Listar todos los eventos
```bash
curl http://localhost:3002/events
```
**Expected**: Array con el evento creado

### Prueba 5: Obtener evento por ID
```bash
curl http://localhost:3002/events/ID_DEL_EVENTO
```
**Expected**: Detalles del evento específico

### Prueba 6: Actualizar evento
```bash
curl -X PUT http://localhost:3002/events/ID_DEL_EVENTO \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_TOKEN" \
  -d '{
    "nombre": "Conferencia de Tecnología 2024",
    "fecha": "2024-12-20",
    "lugar": "Auditorio Principal",
    "capacidad": 150,
    "descripcion": "Conferencia actualizada sobre tecnología"
  }'
```
**Expected**: Evento actualizado

### Prueba 7: Eliminar evento
```bash
curl -X DELETE http://localhost:3002/events/ID_DEL_EVENTO \
  -H "Authorization: Bearer TU_TOKEN"
```
**Expected**: Mensaje de éxito

---

## Pruebas de Service Registrations (con JWT)

### Prueba 8: Crear inscripción (con validación de cupos)
Primero crea un evento con capacidad limitada (ej: capacidad=2)

```bash
curl -X POST http://localhost:3003/registrations \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_TOKEN" \
  -d '{
    "eventId": "ID_DEL_EVENTO",
    "usuarioNombre": "Juan Pérez",
    "usuarioCorreo": "juan@example.com"
  }'
```
**Expected**: Inscripción creada exitosamente

### Prueba 9: Intentar registrar más usuarios que la capacidad
```bash
# Repite la prueba 8 hasta superar la capacidad
# La tercera vez debería fallar con mensaje "El evento no tiene cupos disponibles"
```
**Expected**: Error 400 con mensaje de sin cupos

### Prueba 10: Cancelar inscripción
```bash
curl -X DELETE http://localhost:3003/registrations/ID_INSCRIPCION \
  -H "Authorization: Bearer TU_TOKEN"
```
**Expected**: Inscripción cancelada

### Prueba 11: Obtener eventos disponibles
```bash
curl http://localhost:3003/registrations/events/available \
  -H "Authorization: Bearer TU_TOKEN"
```
**Expected**: Array de eventos con cupos disponibles y conteo de cupos

### Prueba 12: Obtener eventos completos
```bash
curl http://localhost:3003/registrations/events/full \
  -H "Authorization: Bearer TU_TOKEN"
```
**Expected**: Array de eventos sin cupos disponibles

### Prueba 13: Obtener resumen de ocupación
```bash
curl http://localhost:3003/registrations/events/summary \
  -H "Authorization: Bearer TU_TOKEN"
```
**Expected**: Array con estadísticas de ocupación (cupos ocupados, disponibles, porcentaje)

---

## Pruebas de Frontend

### Prueba 14: Registro de usuario desde el frontend
1. Abre http://localhost:5173/register
2. Completa el formulario con datos de prueba
3. Verifica redirección a login

### Prueba 15: Login desde el frontend
1. Abre http://localhost:5173/login
2. Ingresa correo y contraseña
3. Verifica redirección a Home
4. Verifica que el token se guardó en localStorage (F12 → Application → Local Storage)

### Prueba 16: Acceso a rutas protegidas
1. Sin estar logueado, intenta acceder a:
   - http://localhost:5173/events
   - http://localhost:5173/registrations
   - http://localhost:5173/summary
2. **Expected**: Redirección a /login

### Prueba 17: Gestión de eventos
1. Logueate en el sistema
2. Ve a "Gestión de Eventos"
3. Crea un nuevo evento
4. Verifica que aparece en la lista
5. Edita el evento
6. Elimina el evento

### Prueba 18: Registro a eventos
1. Crea varios eventos con diferentes capacidades
2. Ve a "Mis Inscripciones"
3. Regístrate a un evento disponible
4. Verifica que aparece en la lista de disponibles
5. Intenta registrarte al mismo evento nuevamente (debería fallar por índice único)

### Prueba 19: Validación de cupos desde el frontend
1. Crea un evento con capacidad=1
2. Regístrate a ese evento
3. Intenta registrarte nuevamente (debería mostrar error de sin cupos)
4. Cancela la inscripción
5. Verifica que vuelve a estar disponible

### Prueba 20: Resumen de ocupación
1. Crea varios eventos
2. Regístrate a algunos de ellos
3. Ve a "Resumen de Ocupación"
4. Verifica que:
   - Muestra todos los eventos
   - Muestra cupos ocupados/disponibles correctamente
   - La barra de progreso refleja el porcentaje correcto
   - El estado (Completo/Disponible) es correcto

---

## Pruebas de Comunicación entre Servicios

### Prueba 21: Verificar comunicación Service-registrations → Service-events
1. Con los servicios corriendo, observa los logs de service-events
2. Crea una inscripción desde service-registrations
3. **Expected**: Ver en logs de service-events que recibió la petición GET /events/:id

### Prueba 22: Verificar validación de cupos
1. Crea un evento con capacidad=2 en service-events
2. Crea 2 inscripciones en service-registrations
3. Intenta crear una tercera inscripción
4. **Expected**: Error "El evento no tiene cupos disponibles"
5. Cancela una inscripción
6. Intenta crear nuevamente
7. **Expected**: Inscripción creada exitosamente

---

## Pruebas de JWT

### Prueba 23: Acceso sin token a endpoints protegidos
```bash
# Intentar crear evento sin token
curl -X POST http://localhost:3002/events \
  -H "Content-Type: application/json" \
  -d '{"nombre": "Test", "fecha": "2024-12-15", "lugar": "Test", "capacidad": 10}'
```
**Expected**: Error 401 "Token no proporcionado"

### Prueba 24: Acceso con token inválido
```bash
curl -X POST http://localhost:3002/events \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer token_invalido" \
  -d '{"nombre": "Test", "fecha": "2024-12-15", "lugar": "Test", "capacidad": 10}'
```
**Expected**: Error 401 "Token inválido"

### Prueba 25: Acceso a endpoints públicos sin token
```bash
curl http://localhost:3002/events
```
**Expected**: Lista de eventos (sin error)

---

## Pruebas de Persistencia en MongoDB

### Prueba 26: Verificar persistencia de eventos
1. Crea un evento
2. Reinicia service-events (Ctrl+C y pnpm dev)
3. Lista eventos nuevamente
4. **Expected**: El evento sigue existiendo

### Prueba 27: Verificar persistencia de inscripciones
1. Crea una inscripción
2. Reinicia service-registrations
3. Verifica el resumen de ocupación
4. **Expected**: La inscripción sigue existiendo

### Prueba 28: Verificar bases de datos separadas
1. Conecta a MongoDB usando MongoDB Compass o shell
2. Verifica que existen 3 bases de datos:
   - biblioteca-auth
   - biblioteca-eventos
   - biblioteca-registrations
3. **Expected**: Cada base de datos con sus respectivas colecciones

---

## Pruebas de Integración Completa

### Prueba 29: Flujo completo de usuario
1. Registro de nuevo usuario
2. Login
3. Crear 3 eventos con diferentes capacidades
4. Registrarse a 2 eventos
5. Ver resumen de ocupación
6. Cancelar una inscripción
7. Editar un evento
8. Eliminar un evento
9. Logout
10. Intentar acceder sin estar logueado

### Prueba 30: Múltiples usuarios
1. Registra 2 usuarios diferentes
2. Usuario 1 crea un evento con capacidad=3
3. Usuario 1 se registra
4. Usuario 2 se registra
5. Usuario 1 se registra nuevamente (debería fallar por índice único)
6. Usuario  intenta registrar un 4to usuario (debería fallar por capacidad)

---

## Troubleshooting

### Error: "MongoDB connection error"
- Verifica que MongoDB esté corriendo
- Verifica la cadena de conexión en el .env

### Error: "Token inválido"
- Verifica que el JWT_SECRET sea el mismo en todos los servicios
- Verifica que el token no haya expirado

### Error: "Evento no encontrado"
- Verifica que el ID del evento sea correcto
- Verifica que service-events esté corriendo

### Error: "CORS policy"
- Verifica que los servicios tengan el middleware cors configurado
- Verifica que los puertos sean correctos

### Error: "El evento no tiene cupos disponibles"
- Verifica la capacidad del evento
- Verifica el conteo de inscripciones en MongoDB
