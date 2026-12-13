const bmiService = require('../services/bmiService');

const emptyValues = { weight: '', height: '' };

// GET /
function showForm(req, res) {
  res.render('index', { values: emptyValues, errors: [], result: null });
}

// POST /calculate-bmi
function calculate(req, res) {
  const body = req.body || {};
  const values = {
    weight: body.weight === undefined ? '' : String(body.weight),
    height: body.height === undefined ? '' : String(body.height),
  };

  const outcome = bmiService.analyze(body);

  // API clients (JSON body or Accept: application/json) get JSON back
  const wantsJson = req.is('json') || req.accepts(['html', 'json']) === 'json';

  if (!outcome.ok) {
    if (wantsJson) return res.status(400).json({ errors: outcome.errors });
    return res.status(400).render('index', { values, errors: outcome.errors, result: null });
  }

  if (wantsJson) return res.json(outcome.result);
  return res.render('index', { values, errors: [], result: outcome.result });
}

module.exports = { showForm, calculate };
