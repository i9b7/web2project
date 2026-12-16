export const initBooking = () => {
  const forms = document.querySelectorAll('.booking-form');
  for (let i = 0; i < forms.length; i++) {
    const form = forms[i];
    const start = form.querySelector('[name="startDate"]');
    const end = form.querySelector('[name="endDate"]');
    const update = () => {
      if (start.value) {
        const nextDay = new Date(start.value + 'T00:00:00Z');
        nextDay.setUTCDate(nextDay.getUTCDate() + 1);
        end.min = nextDay.toISOString().slice(0, 10);
      }
      const days = (new Date(end.value) - new Date(start.value)) / 86400000;
      const daysLabel = form.querySelector('[data-days]');
      const totalLabel = form.querySelector('[data-total]');
      if (days >= 1) {
        daysLabel.textContent = days + ' أيام';
        totalLabel.textContent = (days * Number(form.getAttribute('data-price'))).toFixed(2);
      } else {
        daysLabel.textContent = '—';
        totalLabel.textContent = '—';
      }
    };
    start.addEventListener('input', update);
    end.addEventListener('input', update);
  }
};
