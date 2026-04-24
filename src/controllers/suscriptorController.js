const Suscriptor = require('../models/Suscriptor');

// GET /api/suscriptores - Obtener todos los suscriptores
const getSuscriptores = async (req, res, next) => {
  try {
    const suscriptores = await Suscriptor.find();
    res.json({
      success: true,
      total: suscriptores.length,
      data: suscriptores,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/suscriptores/:id - Obtener un suscriptor por ID
const getSuscriptorById = async (req, res, next) => {
  try {
    const suscriptor = await Suscriptor.findById(req.params.id);
    if (!suscriptor) {
      return res.status(404).json({ success: false, mensaje: 'Suscriptor no encontrado' });
    }
    res.json({ success: true, data: suscriptor });
  } catch (error) {
    next(error);
  }
};

// POST /api/suscriptores - Crear un suscriptor
const createSuscriptor = async (req, res, next) => {
  try {
    const { email } = req.body;
    const suscriptor = await Suscriptor.create({ email });
    res.status(201).json({
      success: true,
      mensaje: '¡Suscripción exitosa!',
      data: suscriptor,
    });
  } catch (error) {
    // Email duplicado
    if (error.code === 11000) {
      return res.status(400).json({ success: false, mensaje: 'Este email ya está suscrito' });
    }
    next(error);
  }
};

// PUT /api/suscriptores/:id - Actualizar email de un suscriptor
const updateSuscriptor = async (req, res, next) => {
  try {
    const suscriptor = await Suscriptor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!suscriptor) {
      return res.status(404).json({ success: false, mensaje: 'Suscriptor no encontrado' });
    }
    res.json({ success: true, mensaje: 'Suscriptor actualizado correctamente', data: suscriptor });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/suscriptores/:id - Eliminar un suscriptor
const deleteSuscriptor = async (req, res, next) => {
  try {
    const suscriptor = await Suscriptor.findByIdAndDelete(req.params.id);
    if (!suscriptor) {
      return res.status(404).json({ success: false, mensaje: 'Suscriptor no encontrado' });
    }
    res.json({ success: true, mensaje: 'Suscriptor eliminado correctamente' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getSuscriptores, getSuscriptorById, createSuscriptor, updateSuscriptor, deleteSuscriptor };
