# Tercer examen parcial Web

Catálogo de productos con cupones de oferta.

- **backend/**: API REST con Express 5, TypeScript, Sequelize y MySQL.
- **frontend/**: React 19 + Vite + Axios + Tailwind CSS.

La página principal muestra el catálogo de productos y, debajo, la sección **Cupones disponibles** con los cupones que aún no se han usado.

## Requisitos

- Node.js 24 LTS (o una LTS posterior) y npm
- MySQL 8 (local o con Docker)

## 1. Base de datos

### Opción A: MySQL con Docker

```bash
docker run -d --name examen3-mysql -e MYSQL_ROOT_PASSWORD=examen3root -e MYSQL_DATABASE=pos_repaso -p 3306:3306 mysql:8.0
```

Espera unos segundos a que MySQL termine de iniciar y crea el usuario de la aplicación:

```bash
docker exec examen3-mysql mysql -uroot -pexamen3root -e "CREATE USER IF NOT EXISTS 'examen3'@'%' IDENTIFIED WITH mysql_native_password BY 'examen3pass'; GRANT ALL PRIVILEGES ON pos_repaso.* TO 'examen3'@'%'; FLUSH PRIVILEGES;"
```

> Se usa `mysql_native_password` porque MySQL 8 usa `caching_sha2_password` por defecto, y el driver `mysql2` rechaza ese método en conexiones sin TLS.

Carga los productos de ejemplo:

```bash
docker exec -i examen3-mysql mysql -uroot -pexamen3root < backend/seed.sql
```

### Opción B: MySQL instalado localmente

Crea la base `pos_repaso` y un usuario con permisos sobre ella, y después carga la semilla:

```bash
mysql -u root -p < backend/seed.sql
```

La tabla `Offers` no está en la semilla. Sequelize la crea sola al iniciar el backend.

## 2. Backend

```bash
cd backend
cp .env.example .env    # ajusta DB_USER / DB_PASSWORD si usas otros datos
npm install
npm run dev
```

La API queda en `http://localhost:3000/api/v1`.

| Variable | Descripción |
| --- | --- |
| `PORT` | Puerto de la API (3000) |
| `DB_HOST`, `DB_PORT` | Servidor MySQL |
| `DB_USER`, `DB_PASSWORD` | Credenciales de MySQL |
| `DB_NAME` | Base de datos (`pos_repaso`) |
| `ENVIRONMENT` | `DEVELOPMENT` muestra las consultas SQL en consola |
| `ORIGIN` | Origen permitido por CORS (el frontend: `http://localhost:5173`) |

## 3. Frontend

En otra terminal:

```bash
cd frontend
npm install
npm run dev
```

Abre `http://localhost:5173`.

Por defecto el frontend consume `http://localhost:3000/api/v1`. Para usar otra URL, crea `frontend/.env` con `VITE_API_URL=<url>`.

## Endpoints de ofertas

### `POST /api/v1/offers`

Crea un cupón. El servidor genera el código de 6 dígitos y el cupón se guarda con `isUsed: false`.

```bash
curl -X POST http://localhost:3000/api/v1/offers \
  -H "Content-Type: application/json" \
  -d '{"name":"Buen Fin","discountPercentage":15}'
```

| Campo | Regla |
| --- | --- |
| `name` | Texto obligatorio, de 1 a 255 caracteres después de quitar los espacios de los extremos |
| `discountPercentage` | Número entero de 1 a 100 |

Respuestas:

- `201`: devuelve la oferta creada.
- `400`: algún campo falta o es inválido.
- `409`: no se pudo generar un código único.
- `500`: error interno.

### `GET /api/v1/offers`

Devuelve `200` con los cupones cuyo `isUsed` es `false`, ordenados por `id` ascendente. Si no hay ninguno, devuelve `[]`.

```json
[
  { "id": 1, "name": "Buen Fin", "code": "981134", "discountPercentage": 15, "isUsed": false }
]
```

### Marcar un cupón como usado (para pruebas)

No hay un endpoint para esto. Se cambia directamente en la base de datos:

```bash
docker exec examen3-mysql mysql -uexamen3 -pexamen3pass pos_repaso -e "UPDATE Offers SET isUsed = 1 WHERE id = 1;"
```
