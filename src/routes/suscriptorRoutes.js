const express = require('express');
const router = express.Router();
const {
  getSuscriptores,
  getSuscriptorById,
  createSuscriptor,
  updateSuscriptor,
  deleteSuscriptor,
} = require('../controllers/suscriptorController');

router.get('/', getSuscriptores);
router.get('/:id', getSuscriptorById);
router.post('/', createSuscriptor);
router.put('/:id', updateSuscriptor);
router.delete('/:id', deleteSuscriptor);

module.exports = router;
