/* Paneles de WAVEROOM (bolsa y buscador). Si el panel no existe, el enlace navega con normalidad. */
document.addEventListener('click', (event) => {
  const opener = event.target.closest('[data-dialog-open]');
  if (opener && !event.metaKey && !event.ctrlKey && !event.shiftKey) {
    const dialog = document.getElementById(opener.dataset.dialogOpen);
    if (dialog) {
      event.preventDefault();
      dialog.showModal();
      dialog.querySelector('input[type="search"]')?.focus();
    }
    return;
  }

  /* Botón de cerrar, o clic en el fondo */
  const dialog = event.target.closest('.wave-dialog');
  if (dialog && (event.target === dialog || event.target.closest('[data-dialog-close]'))) dialog.close();
});

/* Al cerrar, el foco vuelve al enlace aunque se haya actualizado entretanto */
document.addEventListener(
  'close',
  ({ target }) => {
    if (document.activeElement === document.body) {
      document.querySelector(`[data-dialog-open="${target.id}"]`)?.focus();
    }
  },
  true,
);

/* Editor de temas: abre el panel mientras su sección está seleccionada */
document.addEventListener('shopify:section:select', ({ target }) => {
  const dialog = target.querySelector('.wave-dialog');
  if (dialog && !dialog.open) dialog.showModal();
});
document.addEventListener('shopify:section:deselect', ({ target }) => {
  target.querySelector('.wave-dialog')?.close();
});
