const test = require('node:test');
const assert = require('node:assert/strict');
const bmi = require('../services/bmiService');

test('calculateBmi: 70 kg, 175 cm is about 22.86', () => {
  assert.equal(bmi.calculateBmi(70, 175).toFixed(2), '22.86');
});

test('getCategory: boundaries', () => {
  assert.equal(bmi.getCategory(18.49).key, 'underweight');
  assert.equal(bmi.getCategory(18.5).key, 'normal');
  assert.equal(bmi.getCategory(24.99).key, 'normal');
  assert.equal(bmi.getCategory(25).key, 'overweight');
  assert.equal(bmi.getCategory(29.99).key, 'overweight');
  assert.equal(bmi.getCategory(30).key, 'obese');
});

test('validate: rejects empty, zero, negative and text', () => {
  assert.equal(bmi.validate({ weight: '', height: '' }).errors.length, 2);
  assert.equal(bmi.validate({ weight: '0', height: '-5' }).errors.length, 2);
  assert.equal(bmi.validate({ weight: '70abc', height: 'tall' }).errors.length, 2);
  assert.equal(bmi.validate({}).errors.length, 2);
});

test('validate: accepts comma as decimal separator', () => {
  const out = bmi.validate({ weight: '68,5', height: '175' });
  assert.equal(out.errors.length, 0);
  assert.equal(out.weight, 68.5);
});

test('analyze: returns result object for valid input', () => {
  const out = bmi.analyze({ weight: '95', height: '170' });
  assert.equal(out.ok, true);
  assert.equal(out.result.bmi, 32.9);
  assert.equal(out.result.key, 'obese');
});
