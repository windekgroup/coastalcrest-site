(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var wrapperDiv = document.getElementById('contact-form');
    if (!wrapperDiv) return;

    var form = wrapperDiv.querySelector('form#contactForm');
    var messageDiv = wrapperDiv.querySelector('#message') || document.getElementById('message');
    if (!form) return;

    var submitBtn = form.querySelector('#submit');
    var formTimeField = form.elements['form_time'];

    if (formTimeField) {
      formTimeField.value = Date.now();
    }

    function setButtonLoading(isLoading) {
      if (!submitBtn) return;
      submitBtn.disabled = isLoading;
      submitBtn.setAttribute('aria-busy', String(isLoading));
      submitBtn.style.opacity = isLoading ? '0.6' : '';
      var label = submitBtn.querySelector('span');
      if (label) {
        label.textContent = isLoading ? 'Sending...' : 'Send Message';
      } else {
        submitBtn.textContent = isLoading ? 'Sending...' : 'Send Message';
      }
    }

    function showInlineError(text) {
      if (!messageDiv) {
        alert(text);
        return;
      }
      messageDiv.className = '';
      messageDiv.innerHTML = '<div class="cf-error" role="alert">' + text + '</div>';
    }

    function clearInlineMessage() {
      if (!messageDiv) return;
      messageDiv.innerHTML = '';
      messageDiv.className = '';
    }

    function getValue(name) {
      var field = form.elements[name];
      if (!field) return '';
      return String(field.value || '').trim();
    }

    function isValidEmail(value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    form.addEventListener('submit', function (ev) {
      clearInlineMessage();

      var name = getValue('name');
      var email = getValue('email');
      var phone = getValue('phone');
      var message = getValue('message');

      if (!name) {
        ev.preventDefault();
        showInlineError('Please enter your full name.');
        return;
      }

      if (!email || !isValidEmail(email)) {
        ev.preventDefault();
        showInlineError('Please enter a valid email address.');
        return;
      }

      if (!message) {
        ev.preventDefault();
        showInlineError('Please enter your message.');
        return;
      }

      form.elements['name'].value = name;
      form.elements['email'].value = email;
      form.elements['phone'].value = phone;
      form.elements['message'].value = message;

      setButtonLoading(true);
    });
  });
})();
