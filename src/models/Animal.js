const mongoose = require('mongoose');

const animalSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre del animal es obligatorio'],
      trim: true,
    },
    imagen: {
      type: String,
      required: [true, 'La URL de la imagen es obligatoria'],
      trim: true,
    },
    info: {
      type: String,
      required: [true, 'La información del animal es obligatoria'],
      trim: true,
    },
  },
  {
    timestamps: true, // Agrega createdAt y updatedAt automáticamente
  }
);

module.exports = mongoose.model('Animal', animalSchema);
