# Full-Stack Product Management (ABM) & Auth App

Aplicación web Full-Stack para autenticación de usuarios y gestión de productos (CRUD completo), desarrollada con **React 18 + Vite** en el frontend y **Node.js + Express** en el backend.

## Funcionalidades
- Registro e inicio de sesión de usuarios con contraseñas encriptadas (`bcryptjs`).
- Autenticación basada en **JWT** y manejo de cookies HTTP (`cookie-parser`).
- Validación de datos de entrada en el servidor con **Zod**.
- Operaciones CRUD completas para administración de productos.
- Navegación en frontend con `react-router-dom` y consumo de API mediante `axios`.

## Stack Tecnológico
- **Frontend:** React 18, Vite, React Router, Axios
- **Backend:** Node.js, Express, JWT, bcryptjs, Zod, CORS, Morgan
- **Base de Datos:** MongoDB (Mongoose) / MySQL

## Cómo ejecutarlo localmente

### 1. Backend
```bash
cd backend
npm install
# Configurar variables de entorno en ./env/development.env
npm run dev
```

### 2. Frontend
```bash
cd client
npm install
npm run dev
```
