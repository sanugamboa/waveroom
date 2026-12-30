/* Buscador: muestra productos mientras se escribe. Intro abre la página de resultados. */
let request;
let timer;

function show(dialog, state) {
  const parts = { suggestions: state === 'idle', found: state === 'found', empty: state === 'empty' };
  Object.entries(parts).forEach(([name, visible]) => {
    const element = dialog.querySelector(`[data-search-${name}]`);
    if (element) element.hidden = !visible;
  });
}

async function search(dialog, terms) {
  request?.abort();
  request = new AbortController();
  const { signal } = request;
  const status = dialog.querySelector('[data-search-status]');

  if (terms.length < 2) {
    status.textContent = '';
    show(dialog, 'idle');
    return;
  }

  const params = new URLSearchParams({
    q: terms,
    'resources[type]': 'product',
    'resources[limit]': dialog.dataset.limit,
    section_id: 'wave-search-results',
  });

  try {
    const response = await fetch(`${dialog.dataset.url}?${params}`, { signal });
    if (!response.ok) throw new Error(response.statusText);
    const html = new DOMParser().parseFromString(await response.text(), 'text/html');
    const results = html.querySelector('.wave-search__results');
    if (signal.aborted || !results) return;

    dialog.querySelector('[data-search-results]').replaceChildren(results);
    const all = dialog.querySelector('[data-search-all]');
    const url = new URL(all.href);
    url.searchParams.set('q', terms);
    all.href = url;
    status.textContent = results.dataset.status;
    show(dialog, results.dataset.count === '0' ? 'empty' : 'found');
  } catch (error) {
    /* Si falla, Intro sigue llevando a la página de resultados */
    if (error.name !== 'AbortError') show(dialog, 'idle');
  }
}

document.addEventListener('input', ({ target }) => {
  const dialog = target.closest('#wave-search');
  if (!dialog) return;
  clearTimeout(timer);
  timer = setTimeout(() => search(dialog, target.value.trim()), 250);
});
