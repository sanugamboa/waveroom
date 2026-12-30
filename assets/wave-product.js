/* Página de producto: galería, variantes, cantidad y añadir a la bolsa. */
class WaveProduct extends HTMLElement {
  connectedCallback() {
    this.form = this.querySelector('form');
    this.quantity = this.querySelector('[name="quantity"]');
    this.addButton = this.querySelector('[data-add]');
    this.slides = this.querySelector('.wave-pdp__slides');
    this.variants = JSON.parse(this.querySelector('[data-variants]')?.textContent ?? '[]');

    this.addEventListener('click', this.onClick);
    this.addEventListener('change', this.onChange);
    this.form.addEventListener('submit', this.onSubmit);
    this.slides.addEventListener('scroll', this.markThumb, { passive: true });
    this.updateSteps();
  }

  onClick = ({ target }) => {
    const thumb = target.closest('[data-thumb]');
    const step = target.closest('[data-step]');
    if (thumb) this.showMedia(thumb.dataset.thumb);
    if (step) {
      if (step.dataset.step > 0) this.quantity.stepUp();
      else this.quantity.stepDown();
      this.updateSteps();
    }
  };

  onChange = ({ target }) => {
    if (target === this.quantity) this.updateSteps();
    if (target.closest('[data-option]')) this.selectVariant();
  };

  updateSteps() {
    if (!this.quantity) return;
    const { min, max } = this.quantity;
    const value = Number(this.quantity.value);
    this.querySelector('[data-step="-1"]').disabled = value <= Number(min);
    this.querySelector('[data-step="1"]').disabled = max !== '' && value >= Number(max);
  }

  selectVariant() {
    const chosen = [...this.querySelectorAll('[data-option] input:checked')].map((input) => input.value);
    const variant = this.variants.find(({ options }) => options.every((value, i) => value === chosen[i]));
    const label = this.querySelector('[data-add-label]');
    const available = Boolean(variant?.available);

    this.addButton.disabled = !available;
    label.textContent = available ? label.dataset.available : label.dataset.soldOut;
    if (!variant) return;

    this.form.querySelector('input[name="id"]').value = variant.id;
    this.querySelector('[data-price]').innerHTML = variant.price;
    if (this.quantity) {
      this.quantity.min = variant.min;
      this.quantity.max = variant.max ?? '';
      this.quantity.step = variant.step;
      if (!this.quantity.checkValidity()) this.quantity.value = variant.min;
      this.updateSteps();
    }
    if (variant.media) this.showMedia(variant.media);

    const url = new URL(window.location.href);
    url.searchParams.set('variant', variant.id);
    window.history.replaceState(window.history.state, '', url);
  }

  showMedia(id) {
    const slide = this.slides.querySelector(`[data-media-id="${id}"]`);
    if (slide) this.slides.scrollTo({ left: slide.offsetLeft });
  }

  markThumb = () => {
    const index = Math.round(this.slides.scrollLeft / this.slides.clientWidth);
    this.querySelectorAll('[data-thumb]').forEach((thumb, i) => {
      if (i === index) thumb.setAttribute('aria-current', 'true');
      else thumb.removeAttribute('aria-current');
    });
  };

  onSubmit = async (event) => {
    event.preventDefault();
    if (this.busy) return;
    this.busy = true;
    this.addButton.setAttribute('aria-busy', 'true');

    const added = this.querySelector('[data-added]');
    const failed = this.querySelector('[data-failed]');
    added.hidden = true;
    failed.hidden = true;

    /* La respuesta incluye la cabecera, para actualizar el contador de la bolsa */
    const header = document.querySelector('.wave-header')?.closest('.shopify-section');
    const headerId = header?.id.replace('shopify-section-', '');
    const body = new FormData(this.form);
    if (headerId) body.append('sections', headerId);

    try {
      const response = await fetch(`${this.dataset.cartAddUrl}.js`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body,
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.description);

      if (this.dataset.afterAdd === 'cart') {
        window.location.href = this.dataset.cartUrl;
        return;
      }
      this.updateCartLink(header, result.sections?.[headerId]);
      added.hidden = false;
    } catch (error) {
      const isServerMessage = error.constructor === Error && error.message;
      failed.textContent = isServerMessage ? error.message : this.dataset.error;
      failed.hidden = false;
    } finally {
      this.busy = false;
      this.addButton.removeAttribute('aria-busy');
    }
  };

  updateCartLink(header, html) {
    if (!html) return;
    const next = new DOMParser().parseFromString(html, 'text/html').querySelector('.wave-header__count');
    const link = header.querySelector('.wave-header__count')?.parentElement;
    if (next && link) link.replaceWith(next.parentElement);
  }
}

if (!customElements.get('wave-product')) customElements.define('wave-product', WaveProduct);
