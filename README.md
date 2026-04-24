# 🌊 Backend - Mundo Marino

Backend desarrollado con **Node.js**, **Express** y **MongoDB (Mongoose)** para el proyecto Mundo Marino.

## 📦 Instalación

```bash
npm install
```

## ⚙️ Variables de entorno

Crea un archivo `.env` en la raíz con:

```
MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/mundo-marino
PORT=3000
```

## 🚀 Ejecutar en desarrollo

```bash
npm run dev
```

## 🔗 Endpoints

### Animales `/api/animales`

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /api/animales | Obtener todos los animales |
| GET | /api/animales/:id | Obtener un animal por ID |
| POST | /api/animales | Crear un animal |
| PUT | /api/animales/:id | Actualizar un animal |
| DELETE | /api/animales/:id | Eliminar un animal |

#### Ejemplo body para POST/PUT:
```json
{
  "nombre": "Tortuga Marina",
  "imagen": "https://ejemplo.com/tortuga.jpg",
  "info": "Las tortugas marinas llevan más de 100 millones de años en los océanos."
}
```

### Suscriptores `/api/suscriptores`

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /api/suscriptores | Obtener todos los suscriptores |
| GET | /api/suscriptores/:id | Obtener un suscriptor por ID |
| POST | /api/suscriptores | Crear un suscriptor |
| PUT | /api/suscriptores/:id | Actualizar un suscriptor |
| DELETE | /api/suscriptores/:id | Eliminar un suscriptor |

#### Ejemplo body para POST/PUT:
```json
{
  "email": "ejemplo@correo.com"
}
```
