/* Bolsa: cambia cantidades, elimina artículos y actualiza todo lo que la muestra. */
const sectionId = (element) => element.closest('.shopify-section')?.id.replace('shopify-section-', '');
const liveElements = () => [...document.querySelectorAll('[data-cart-live]')];

function render(sections = {}) {
  const focusedId = document.activeElement?.id;
  const hadFocus = Boolean(document.activeElement?.closest('[data-cart-live="contents"]'));

  liveElements().forEach((element) => {
    const html = sections[sectionId(element)];
    if (!html) return;
    const next = new DOMParser()
      .parseFromString(html, 'text/html')
      .querySelector(`[data-cart-live="${element.dataset.cartLive}"]`);
    if (next) element.replaceWith(next);
  });

  if (!hadFocus) return;
  const same = focusedId && document.getElementById(focusedId);
  const target = same && !same.disabled ? same : document.querySelector('.wave-cart__heading');
  target?.focus();
}

function setStatus(message) {
  document.querySelectorAll('[data-cart-status]').forEach((element) => {
    element.textContent = message;
  });
}

async function change(key, quantity) {
  const { cartChangeUrl, cartError } = document.querySelector('[data-cart-change-url]').dataset;
  const contents = document.querySelector('[data-cart-live="contents"]');
  contents?.setAttribute('aria-busy', 'true');
  setStatus('');

  try {
    const response = await fetch(`${cartChangeUrl}.js`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        id: key,
        quantity,
        sections: [...new Set(liveElements().map(sectionId).filter(Boolean))],
        sections_url: window.location.pathname,
      }),
    });
    const result = await response.json();
    if (!response.ok) {
      setStatus(result.description || cartError);
      resetQuantities();
      return;
    }
    render(result.sections);
  } catch {
    setStatus(cartError);
    resetQuantities();
  } finally {
    contents?.removeAttribute('aria-busy');
  }
}

/* Si Shopify rechaza el cambio, el campo vuelve a la cantidad real */
function resetQuantities() {
  document.querySelectorAll('[data-cart-line]').forEach((input) => {
    input.value = input.defaultValue;
  });
}

/* Los cambios se envían de uno en uno; varios clics seguidos cuentan como uno */
let queue = Promise.resolve();
const timers = new Map();
function schedule(key, quantity, delay = 0) {
  clearTimeout(timers.get(key));
  timers.set(
    key,
    setTimeout(() => {
      timers.delete(key);
      queue = queue.then(() => change(key, quantity));
    }, delay),
  );
}

document.addEventListener('click', (event) => {
  const step = event.target.closest('[data-cart-step]');
  const remove = event.target.closest('[data-cart-remove]');
  if (step) {
    const input = step.parentElement.querySelector('[data-cart-line]');
    if (step.dataset.cartStep > 0) input.stepUp();
    else input.stepDown();
    schedule(input.dataset.cartLine, Number(input.value), 300);
  }
  if (remove) {
    event.preventDefault();
    schedule(remove.dataset.cartRemove, 0);
  }
});

document.addEventListener('change', ({ target }) => {
  if (!target.matches('[data-cart-line]')) return;
  if (target.value === '' || !target.checkValidity()) target.value = target.defaultValue;
  else schedule(target.dataset.cartLine, Number(target.value));
});

/* Intro en la cantidad la actualiza, en vez de ir al checkout */
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || !event.target.matches?.('[data-cart-line]')) return;
  event.preventDefault();
  event.target.blur();
});

document.addEventListener('wave:cart-updated', ({ detail }) => {
  render(detail.sections);
  setStatus('');
  const dialog = document.getElementById('wave-cart');
  if (detail.open && dialog && !dialog.open) dialog.showModal();
});

/* Al volver del checkout con el botón Atrás, la página guardada puede estar anticuada */
window.addEventListener('pageshow', (event) => {
  if (event.persisted) window.location.reload();
});
