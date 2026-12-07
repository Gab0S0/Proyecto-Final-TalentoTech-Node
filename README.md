# Proyecto Final Integrador - Talento Tech Node.js

API REST desarrollada como Proyecto Final Integrador del curso de Backend con Node.js de Talento Tech.

## Tecnologías utilizadas

- Node.js
- Express
- Firebase / Cloud Firestore
- JSON Web Token (JWT)
- dotenv
- cors
- body-parser

## Funcionalidades

La API permite consultar, crear y eliminar productos almacenados en Cloud Firestore.

También cuenta con autenticación mediante JWT para proteger las operaciones sensibles.

## Endpoints

### Productos

| Método | Endpoint | Autenticación |
|---|---|---|
| GET | `/api/products` | No |
| GET | `/api/products/:id` | No |
| POST | `/api/products/create` | Bearer Token |
| DELETE | `/api/products/:id` | Bearer Token |

### Autenticación

| Método | Endpoint |
|---|---|
| POST | `/auth/login` |

Credenciales utilizadas para la demostración del proyecto:

```json
{
  "email": "admin@gmail.com",
  "password": "123456"
}
```

El login devuelve un token JWT que debe enviarse en las rutas protegidas mediante el header:

```text
Authorization: Bearer TOKEN
```

## Estructura del proyecto

```text
src/
├── controllers/
│   ├── auth.controller.js
│   └── products.controller.js
├── data/
│   └── data.js
├── middlewares/
│   └── auth.middleware.js
├── models/
│   └── products.model.js
├── routes/
│   ├── auth.routes.js
│   └── products.routes.js
├── services/
│   ├── auth.service.js
│   └── products.service.js
└── utils/
    └── token.js
```

## Variables de entorno

El proyecto utiliza un archivo `.env` que no se incluye en el repositorio.

Variables necesarias:

```env
FIREBASE_API_KEY=
FIREBASE_AUTH_DOMAIN=
FIREBASE_PROJECT_ID=
FIREBASE_STORAGE_BUCKET=
FIREBASE_MESSAGING_SENDER_ID=
FIREBASE_APP_ID=
JWT_SECRET=
```

## Instalación

Clonar el repositorio e instalar las dependencias:

```bash
npm install
```

Luego crear el archivo `.env` con las variables correspondientes y ejecutar:

```bash
npm start
```

El servidor utiliza por defecto:

```text
http://localhost:3000
```

## Base de datos

Los productos se almacenan en una colección de Cloud Firestore llamada:

```text
products
```

Cada producto contiene los campos:

- `nombre`
- `precio`
- `categoria`
- `stock`

## Autor

Gabriel