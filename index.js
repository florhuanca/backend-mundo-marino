const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./src/config/db');
const animalRoutes = require('./src/routes/animalRoutes');
const suscriptorRoutes = require('./src/routes/suscriptorRoutes');
const errorHandler = require('./src/middlewares/errorHandler');

// Cargar variables de entorno
dotenv.config();

// Conectar a MongoDB
connectDB();

const app = express();

// ── Middlewares globales ──
app.use(cors());
app.use(express.json());

// ── Ruta de bienvenida ──
app.get('/', (req, res) => {
  res.json({ mensaje: '🌊 API de Mundo Marino funcionando correctamente' });
});

// ── Rutas ──
app.use('/api/animales', animalRoutes);
app.use('/api/suscriptores', suscriptorRoutes);

// ── Middleware de errores ──
app.use(errorHandler);

// ── Levantar servidor ──
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en el puerto ${PORT}`);
});
