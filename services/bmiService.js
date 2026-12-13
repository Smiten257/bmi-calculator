// Business logic only: no Express here, so it is easy to test.

const LIMITS = {
  weight: { min: 1, max: 500 }, // kg
  height: { min: 50, max: 272 }, // cm
};

// BMI scale used by the result bar (values outside are clamped)
const SCALE = { min: 10, max: 40 };

const CATEGORIES = {
  underweight: {
    key: 'underweight',
    label: 'Underweight',
    message: 'Your BMI is below the normal range.',
  },
  normal: {
    key: 'normal',
    label: 'Normal weight',
    message: 'Your BMI is within the normal range.',
  },
  overweight: {
    key: 'overweight',
    label: 'Overweight',
    message: 'Your BMI is above the normal range.',
  },
  obese: {
    key: 'obese',
    label: 'Obese',
    message: 'Your BMI is in the obese range.',
  },
};

// Accepts numbers and strings ("70", " 68,5 "). Returns NaN for anything else.
function parseNumber(value) {
  if (typeof value === 'number') return value;
  if (typeof value !== 'string') return NaN;
  const text = value.trim().replace(',', '.');
  if (text === '') return NaN;
  return Number(text); // Number('70abc') is NaN, unlike parseFloat
}

function validate({ weight, height } = {}) {
  const errors = [];
  const w = parseNumber(weight);
  const h = parseNumber(height);

  if (!Number.isFinite(w) || w <= 0) {
    errors.push('Weight must be a positive number (kg).');
  } else if (w < LIMITS.weight.min || w > LIMITS.weight.max) {
    errors.push(`Weight must be between ${LIMITS.weight.min} and ${LIMITS.weight.max} kg.`);
  }

  if (!Number.isFinite(h) || h <= 0) {
    errors.push('Height must be a positive number (cm).');
  } else if (h < LIMITS.height.min || h > LIMITS.height.max) {
    errors.push(`Height must be between ${LIMITS.height.min} and ${LIMITS.height.max} cm.`);
  }

  return { errors, weight: w, height: h };
}

// BMI = weight (kg) / height^2 (m)
function calculateBmi(weightKg, heightCm) {
  const heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
}

// Boundaries are continuous, so values like 24.95 are not left uncategorised.
function getCategory(bmi) {
  if (bmi < 18.5) return CATEGORIES.underweight;
  if (bmi < 25) return CATEGORIES.normal;
  if (bmi < 30) return CATEGORIES.overweight;
  return CATEGORIES.obese;
}

function markerPercent(bmi) {
  const clamped = Math.min(Math.max(bmi, SCALE.min), SCALE.max);
  return Number((((clamped - SCALE.min) / (SCALE.max - SCALE.min)) * 100).toFixed(1));
}

// Full pipeline: validate -> calculate -> categorise
function analyze(input) {
  const { errors, weight, height } = validate(input);
  if (errors.length > 0) return { ok: false, errors };

  const bmi = calculateBmi(weight, height);
  const category = getCategory(bmi);

  return {
    ok: true,
    result: {
      bmi: Number(bmi.toFixed(1)),
      category: category.label,
      key: category.key,
      message: category.message,
      weight,
      height,
      markerPercent: markerPercent(bmi),
    },
  };
}

module.exports = { parseNumber, validate, calculateBmi, getCategory, analyze, LIMITS };
