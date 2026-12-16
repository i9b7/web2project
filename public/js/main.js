import { initBooking } from './cars.js';
import { initTableSearch } from './sidebar.js';

initBooking();
initTableSearch();

const forms = document.querySelectorAll('form[data-confirm]');
for (let i = 0; i < forms.length; i++) {
  forms[i].addEventListener('submit', event => {
    const form = event.currentTarget;
    if (!window.confirm(form.getAttribute('data-confirm'))) event.preventDefault();
  });
}

const images = document.querySelectorAll('.custom-photo img');
for (let i = 0; i < images.length; i++) {
  const image = images[i];
  const showFallback = () => {
    const fallback = image.getAttribute('data-fallback');
    if (fallback && image.getAttribute('src') !== fallback) {
      image.src = fallback;
      image.setAttribute('data-fallback', '/images/cars/default-car.svg');
    } else if (image.getAttribute('src') !== '/images/cars/default-car.svg') {
      image.src = '/images/cars/default-car.svg';
    }
  };
  image.addEventListener('error', showFallback);
  if (image.complete && !image.naturalWidth) showFallback();
}
// تأكيد كلمة المرور يُفحص في الخادم، وrequired وminlength يفحصهما المتصفح.
