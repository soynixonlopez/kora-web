# Instrucciones de Uso - CuraWeb Demo

## 🚀 Inicio Rápido

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Iniciar servidor de desarrollo:**
   ```bash
   npm run dev
   ```

3. **Abrir en el navegador:**
   ```
   http://localhost:3000
   ```

## 🔐 Credenciales de Demo

### Usuario Administrador
- **Email:** `admin@curaweb.com`
- **Password:** Cualquier contraseña funciona (demo)

### Usuario Normal
- **Email:** Cualquier email
- **Password:** Cualquier contraseña funciona (demo)

## 📱 Rutas Principales

### Públicas
- `/` - Home page
- `/login` - Iniciar sesión
- `/register` - Registrarse

### Dashboard Usuario
- `/dashboard` - Dashboard principal
- `/dashboard/reservar` - Reservar cancha
- `/dashboard/reservas` - Mis reservas
- `/dashboard/membresia` - Mi membresía
- `/dashboard/qr` - Mi código QR
- `/dashboard/perfil` - Mi perfil

### Panel Administración
- `/admin` - Dashboard admin
- `/admin/usuarios` - Gestión de usuarios
- `/admin/reservas` - Gestión de reservas
- `/admin/canchas` - CRUD de canchas
- `/admin/membresias` - Configuración de planes
- `/admin/reportes` - Reportes y estadísticas

## 🎨 Características Implementadas

✅ Home page moderna estilo SaaS
✅ Autenticación mock con localStorage
✅ Dashboard de usuario completo
✅ Panel de administración
✅ Sistema de reservas
✅ Generación de códigos QR
✅ Gestión de membresías
✅ Diseño responsive
✅ Protección de rutas
✅ Animaciones y transiciones

## 📦 Estructura del Proyecto

```
/app
  /dashboard        # Dashboard usuario
  /admin            # Panel administración
  /login            # Login
  /register         # Registro
  page.tsx          # Home

/components
  /layouts          # Layouts (Navbar, Footer, Dashboard, Admin)
  /ui               # Componentes UI base
  /auth             # Protección de rutas

/hooks
  useAuth.ts        # Hook de autenticación

/lib
  mockData.ts       # Datos mock
  utils.ts          # Utilidades
```

## 🔄 Próximos Pasos

Para convertir esto en producción:

1. **Backend:**
   - Integrar Supabase para base de datos
   - Implementar autenticación real
   - API routes para CRUD

2. **Pagos:**
   - Integrar Stripe para membresías
   - Sistema de facturación

3. **Mejoras:**
   - Notificaciones en tiempo real
   - Sistema de emails
   - Calendario avanzado
   - App móvil

## 🛠️ Tecnologías

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Lucide React (Iconos)
- QRCode React
- date-fns

## 📝 Notas

- Todos los datos se guardan en localStorage (solo demo)
- No hay backend real, todo es mock
- Las reservas y usuarios son datos de ejemplo
- El código QR se genera dinámicamente pero no se valida realmente
