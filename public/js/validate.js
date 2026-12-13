// Client-side validation: gives instant feedback before the form is sent.
// The server validates again, because client checks can be bypassed.
(function () {
  var form = document.getElementById('bmi-form');
  var errorBox = document.getElementById('form-error');
  var errorList = document.getElementById('error-list');
  if (!form) return;

  function toNumber(text) {
    var cleaned = String(text).trim().replace(',', '.');
    if (cleaned === '') return NaN;
    return Number(cleaned);
  }

  function showErrors(messages) {
    errorList.innerHTML = '';
    messages.forEach(function (message) {
      var li = document.createElement('li');
      li.textContent = message;
      errorList.appendChild(li);
    });
    errorBox.hidden = messages.length === 0;
  }

  form.addEventListener('submit', function (event) {
    var weight = toNumber(form.weight.value);
    var height = toNumber(form.height.value);
    var messages = [];
    var firstBad = null;

    if (!Number.isFinite(weight) || weight <= 0) {
      messages.push('Weight must be a positive number (kg).');
      firstBad = firstBad || form.weight;
    }
    if (!Number.isFinite(height) || height <= 0) {
      messages.push('Height must be a positive number (cm).');
      firstBad = firstBad || form.height;
    }

    form.weight.setAttribute('aria-invalid', String(!Number.isFinite(weight) || weight <= 0));
    form.height.setAttribute('aria-invalid', String(!Number.isFinite(height) || height <= 0));

    if (messages.length > 0) {
      event.preventDefault();
      showErrors(messages);
      firstBad.focus();
    }
  });
})();
