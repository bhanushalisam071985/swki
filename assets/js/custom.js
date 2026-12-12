document.getElementById('year').textContent = new Date().getFullYear();

var pageLoader = document.getElementById('pageLoader');
function hidePageLoader() {
  pageLoader.classList.add('is-hidden');
  pageLoader.setAttribute('aria-hidden', 'true');
}
window.addEventListener('load', function () {
  window.setTimeout(hidePageLoader, 300);
});
window.setTimeout(hidePageLoader, 5000);

var navbar = document.querySelector('.navbar');
function syncHeroHeight() {
  document.documentElement.style.setProperty('--nav-height', Math.ceil(navbar.getBoundingClientRect().height) + 'px');
}
syncHeroHeight();
window.addEventListener('resize', syncHeroHeight);
navbar.addEventListener('shown.bs.collapse', syncHeroHeight);
navbar.addEventListener('hidden.bs.collapse', syncHeroHeight);

var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReducedMotion && typeof AOS !== 'undefined') {
  document.querySelectorAll('header.hero, section, .trust-strip, .footer').forEach(function (element) {
    element.setAttribute('data-aos', 'fade-up');
  });
  AOS.init({ duration: 1300, easing: 'ease-out-cubic', once: true, offset: 70 });
}

var enquiryForm = document.getElementById('enquiryForm');
var enquiryNotice = document.getElementById('enquiryNotice');
enquiryForm.addEventListener('input', function (event) {
  var field = event.target;
  if (field.id === 'phone') {
    var digits = field.value.replace(/\D/g, '').length;
    var validPhoneCharacters = /^\+?[0-9 ().-]+$/.test(field.value);
    field.setCustomValidity(!validPhoneCharacters || digits < 7 || digits > 15 ? 'Enter a phone number using valid formatting and 7 to 15 digits.' : '');
  } else if (field.required && field.type !== 'email') {
    field.setCustomValidity(field.value.trim() ? '' : 'This field is required.');
  }
  enquiryNotice.classList.add('d-none');
});
enquiryForm.addEventListener('submit', function (event) {
  event.preventDefault();
  enquiryForm.classList.add('was-validated');
  enquiryNotice.classList.add('d-none');
  if (!enquiryForm.checkValidity()) {
    enquiryForm.querySelector(':invalid').focus();
    return;
  }
  enquiryNotice.classList.remove('d-none');
});

if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
  var floatingElements = document.querySelectorAll('[data-move]');
  document.addEventListener('pointermove', function (event) {
    var x = (event.clientX / window.innerWidth - 0.5) * 2;
    var y = (event.clientY / window.innerHeight - 0.5) * 2;
    floatingElements.forEach(function (element) {
      var distance = Number(element.dataset.move);
      element.style.transform = 'translate3d(' + (x * distance).toFixed(1) + 'px, ' + (y * distance).toFixed(1) + 'px, 0)';
    });
  });
  document.addEventListener('pointerleave', function () {
    floatingElements.forEach(function (element) {
      element.style.transform = '';
    });
  });
}