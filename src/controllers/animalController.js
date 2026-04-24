const Animal = require('../models/Animal');

// GET /api/animales - Obtener todos los animales
const getAnimales = async (req, res, next) => {
  try {
    const animales = await Animal.find();
    res.json({
      success: true,
      total: animales.length,
      data: animales,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/animales/:id - Obtener un animal por ID
const getAnimalById = async (req, res, next) => {
  try {
    const animal = await Animal.findById(req.params.id);
    if (!animal) {
      return res.status(404).json({ success: false, mensaje: 'Animal no encontrado' });
    }
    res.json({ success: true, data: animal });
  } catch (error) {
    next(error);
  }
};

// POST /api/animales - Crear un animal
const createAnimal = async (req, res, next) => {
  try {
    const { nombre, imagen, info } = req.body;
    const animal = await Animal.create({ nombre, imagen, info });
    res.status(201).json({ success: true, mensaje: 'Animal creado correctamente', data: animal });
  } catch (error) {
    next(error);
  }
};

// PUT /api/animales/:id - Actualizar un animal
const updateAnimal = async (req, res, next) => {
  try {
    const animal = await Animal.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!animal) {
      return res.status(404).json({ success: false, mensaje: 'Animal no encontrado' });
    }
    res.json({ success: true, mensaje: 'Animal actualizado correctamente', data: animal });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/animales/:id - Eliminar un animal
const deleteAnimal = async (req, res, next) => {
  try {
    const animal = await Animal.findByIdAndDelete(req.params.id);
    if (!animal) {
      return res.status(404).json({ success: false, mensaje: 'Animal no encontrado' });
    }
    res.json({ success: true, mensaje: 'Animal eliminado correctamente' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAnimales, getAnimalById, createAnimal, updateAnimal, deleteAnimal };
