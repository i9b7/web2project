export const initTableSearch = () => {
  const inputs = document.querySelectorAll('[data-table-search]');
  for (let i = 0; i < inputs.length; i++) {
    const input = inputs[i];
    const table = document.getElementById(input.getAttribute('data-table-search'));
    input.addEventListener('input', () => {
      const query = input.value.trim().toLowerCase();
      const rows = table.querySelectorAll('tbody tr');
      let count = 0;
      for (let j = 0; j < rows.length; j++) {
        rows[j].hidden = rows[j].textContent.toLowerCase().indexOf(query) === -1;
        if (!rows[j].hidden) count++;
      }
      table.closest('.management-panel').querySelector('.table-no-results').hidden = count > 0;
    });
  }
};
