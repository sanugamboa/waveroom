# Waveroom Theme Agent Guide

Shopify theme built with JSON templates, sections, and snippets. This file
lists the repository conventions that aren't obvious from an individual file.
The code is the source of truth.

## Non-negotiables when editing this theme

- **No theme blocks:** no `blocks/` folder and no `{% block %}` or
  `{% partial %}` tags. Repeatable items (cards, benefits) are section blocks:
  declare them in the section's `{% schema %}` and loop over `section.blocks`.
- **Use Shopify's default templates:** one JSON template per page type
  (`index`, `product`, `collection`, ...). Add an alternate template
  (`page.<name>.json`) only when a page needs a different composition.
  Renaming an alternate template unassigns it from the pages that use it.
- **JSON templates only list sections.** Markup lives in `sections/`.
  Exception: `gift_card.liquid`, which Shopify requires to be Liquid.
- **Merchant-editable content:** expose text, images, links, products and
  colors as section settings. Spacing and font sizes can be fixed in CSS.
- **No Liquid-embedded assets:** no `{% stylesheet %}`, no `{% javascript %}`.
  All CSS and JavaScript live in `assets/`.
- **Whitespace matters:** include whitespace between an HTML tag name and a
  following Liquid delimiter (`<li {% ... %}`, not `<li{% ... %}`).
- **Translated UI:** fixed interface strings use a literal
  `{{ 'key' | t }}` call, with the key in both `en.default.json` and `es.json`.
  Editable content comes from settings, whose defaults are in Spanish.
- **Shopify routes for storefront URLs:** use Liquid `routes.*` for every
  storefront path; never hardcode `/cart`, `/search`, or `/collections`.

## Page structure

```
layout/theme.liquid    → wave-header-group + <main> content_for_layout + wave-footer-group
layout/password.liquid → <main> content_for_layout
templates/*.json       → sections/*.liquid → snippets/*.liquid
```

## Sections

- `wave-*`: designed Waveroom sections. `wave-header-group.json` and
  `wave-footer-group.json` are the section groups shown on every page.
- `main-*`: main content of a default template. They have no presets, because
  they only work in their own template, and wrap content in `.page-container`.
- Reusable sections include `presets` so merchants can add them.
- Put `{{ block.shopify_attributes }}` on the root element of each section
  block so the theme editor can identify it.

## Snippets

Start with a `{% doc %}` header that documents typed parameters.

Keep `.theme-check.yml` as `extends: theme-check:recommended` with zero
overrides. Fix Theme Check errors in the code instead of adding exceptions.

## Theme map

```
assets/     CSS, JavaScript, fonts, icons and images
config/     global theme settings
layout/     theme.liquid, password.liquid
locales/    en.default.json, es.json, en.default.schema.json
sections/   wave-* and main-* sections, header and footer groups
snippets/   shared markup
templates/  JSON templates (gift_card.liquid is the exception)
```
