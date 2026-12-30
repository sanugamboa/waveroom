document.addEventListener('change', (event) => {
  if (event.target.matches('.wave-catalog select[name="sort_by"]')) {
    event.target.form.requestSubmit();
  }
});
document.documentElement.classList.add('wave-sort-enabled');
