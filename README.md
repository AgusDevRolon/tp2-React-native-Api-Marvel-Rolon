# TP N° 2 - React Native

## Descripción
Proyecto fullstack con backend en Node.js + Express y frontend en React + Vite.

La aplicación gestiona personajes de cómics y permite:
- listar personajes
- ver personaje por ID
- crear personajes
- actualizar personajes
- eliminar personajes
- buscar personajes por nombre o alias

## Estructura del proyecto
- `backend/` - código del servidor y API REST
- `Frontend/` - aplicación React que consume la API
- `TRABAJO PRÁCTICO Nro 2 - React Native.pdf` - consigna del trabajo práctico

## Requisitos previos
- Node.js instalado
- XAMPP instalado y funcionando
- MySQL/MariaDB activo en XAMPP

## Configuración de la base de datos
1. Abre XAMPP y arranca `MySQL`.
2. Asegúrate de que el servicio use el puerto `3306`.
3. Verifica que existe la base de datos `marvel_api`.

Si no está creada, ejecuta en MySQL:

```sql
CREATE DATABASE marvel_api;
```

## Variables de entorno
El proyecto utiliza el archivo `.env` en la raíz del workspace con estas variables:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=marvel_api
DB_DIALECT=mysql
DB_PORT=3306
```

Puedes usar el archivo `env.example` como plantilla para crear tu archivo `.env` local.

## Configuración adicional para el profesor
El repositorio incluye un archivo `init-db.sql` con la estructura necesaria para crear la base de datos y la tabla de `personajes`.

Para ejecutar el script SQL en MySQL:

```sql
SOURCE init-db.sql;
```

O desde la terminal de MySQL:

```bash
mysql -u root -p < init-db.sql
```

Asegúrate de que las credenciales coincidan con tu instalación de MySQL.

## Instalación

Desde la raíz del proyecto:

```bash
npm install
```

Luego instala dependencias del frontend:

```bash
cd Frontend
npm install
```

## Ejecución

1. Arranca MySQL en XAMPP.
2. Desde la raíz del proyecto ejecuta:

```bash
npm run dev
```

Esto levantará el backend en:

```
http://localhost:3000
```

3. En otra terminal, arranca el frontend:

```bash
cd Frontend
npm run dev
```

El frontend se ejecutará en la dirección que muestre Vite (por ejemplo, `http://localhost:5173`).

## Notas importantes
- Si el backend muestra `Error al conectar a la base de datos: ConnectionRefusedError`, revisa que MySQL esté encendido en XAMPP.
- El frontend consume la API en `http://localhost:3000/api/personajes`.
- No incluyas `node_modules` en el repositorio final.

## Comandos útiles
- Iniciar solo backend (desde la raíz): `npm run dev`
- Iniciar frontend: `cd Frontend && npm run dev`

## Cumplimiento de consignas
El proyecto implementa:
- API REST con CRUD completo
- validación de campos obligatorios
- manejo de errores 400/404/500
- CORS y `express.json()`
- frontend con formulario, lista, item y búsqueda
- uso de hooks `useState` y `useEffect`
- consumo de API con `fetch` y `async/await`
