const mongoose = require('mongoose');

const suscriptorSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, 'El email es obligatorio'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Por favor ingresa un email válido'],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Suscriptor', suscriptorSchema);
