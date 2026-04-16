# Angendalo

> PWA para gestión de negocios y reserva de turnos online.

⚠️ **Proyecto en desarrollo activo** — funcionalidades core implementadas, nuevas features en progreso.

---

## ¿Qué es?

Angendalo permite a cualquier negocio (peluquería, consultorio, estudio, etc.) crear su perfil digital y recibir turnos online sin intermediarios.

**Vista del negocio (dueño):**
- Registro con foto de perfil, nombre y descripción
- Configuración de horarios de atención
- Alta, edición y eliminación de servicios
- Panel de turnos recibidos

**Vista del cliente (usuario):**
- Búsqueda y visualización de negocios
- Consulta de servicios y disponibilidad
- Solicitud de turnos online

---

## Stack

| Capa | Tecnología |
|------|-----------|
| Frontend | React · TypeScript · Tailwind CSS |
| Framework | Next.js (App Router) |
| Backend | Node.js · Express |
| Base de datos | PostgreSQL |
| Deploy | — (local / en progreso) |

---

## Instalación local

```bash
# Clonar el repositorio
git clone https://github.com/lucasgiorgi95/angendalo.git
cd angendalo

# Instalar dependencias
npm install

# Variables de entorno
cp .env.example .env
# Completar con tus credenciales de PostgreSQL

# Correr en desarrollo
npm run dev
```

---

## Roadmap

- [x] Autenticación y roles (dueño / usuario)
- [x] CRUD de servicios y horarios
- [x] Solicitud de turnos
- [ ] Notificaciones por email
- [ ] Deploy en Vercel + Railway
- [ ] Panel de métricas para el negocio

---

## Autor

**Lucas Giorgi** · [LinkedIn](https://linkedin.com/in/giorgilucas) · [GitHub](https://github.com/lucasgiorgi95)
