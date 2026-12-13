const express = require('express');
const bmiController = require('../controllers/bmiController');

const router = express.Router();

// GET /  -> HTML form
router.get('/', bmiController.showForm);

// POST /calculate-bmi  -> validate input, calculate BMI, show result
router.post('/calculate-bmi', bmiController.calculate);

module.exports = router;
