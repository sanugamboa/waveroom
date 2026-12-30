# MCP-001: hero de inicio

- **Fecha:** 2026-12-30
- **Objetivo:** llevar el hero de la página de inicio de Figma a un bloque Liquid del tema Skeleton, sin modificar archivos existentes.
- **Diseño:** archivo `sNLCRHisl3dv2vXP6e84YL`, página `1:1129`, hero `1:1171`.

## Servidores y herramientas MCP

| Servidor | Herramienta | Resultado |
|---|---|---|
| Figma MCP | `whoami` | Plan Starter, puesto View |
| Figma MCP | `create_session` | Sesión creada |
| Figma MCP | `get_design_context` (`1:1129`) | Medidas, colores, tipografías, textos y captura |
| Figma MCP | `get_metadata` (`0:1`) | 6 pantallas de 1280 px; ninguna móvil |
| Figma MCP | `get_screenshot` (`1:1172`) | Foto del hero, 1101 x 575 px |
| Figma MCP | `use_figma`, solo lectura (2 llamadas) | Los 2 iconos SVG; la segunda llamada falló |
| Shopify Dev MCP 1.19.8 | `learn_shopify_api` | Guía de Liquid |
| Shopify Dev MCP 1.19.8 | `search_docs_chunks` (2 llamadas) | Fallaron |
| Shopify Dev MCP 1.19.8 | `validate_theme` | Los 2 archivos Liquid nuevos son válidos |

El Shopify Dev MCP se ejecutó en el entorno en la nube de Claude, sobre una copia del tema. No estaba conectado como servidor del chat ni en el equipo local.

## Archivos creados

- `blocks/wave-hero.liquid`
- `templates/index.wave.liquid`
- `assets/wave-hero.css`, `assets/wave-fonts.css`
- `assets/wave-hero-headphones.jpg`
- `assets/wave-icon-arrow-right.svg`, `assets/wave-icon-arrow-up-right.svg`
- `assets/wave-space-grotesk-700.woff2`, `assets/wave-manrope-variable.woff2`, `assets/wave-space-mono-700.woff2`

Archivos modificados: ninguno.

## Errores y soluciones

| Error | Solución |
|---|---|
| La red del entorno bloqueó la descarga de recursos desde figma.com | Se obtuvieron mediante el propio Figma MCP |
| Exportar la foto a 1536 px superó el límite de 64 000 bytes de `use_figma` | Se usó la exportación de 1101 px, convertida a JPG |
| `search_docs_chunks` no pudo conectarse | Se consultó shopify.dev por búsqueda web |
| No se pudieron confirmar los identificadores de las fuentes en la biblioteca de Shopify | Se incluyeron las fuentes como archivos del tema |

## Ajustes manuales

- El posicionamiento absoluto del código de referencia se convirtió en flexbox con tamaños fluidos.
- La versión móvil se diseñó sin referencia en Figma.
- La altura crece por encima de 1280 px para no recortar la foto.

## Validaciones

- Theme Check (Shopify CLI): 28 archivos, sin errores.
- `validate_theme` del Shopify Dev MCP: válido.
- Render local con LiquidJS y Chrome en 320, 375, 390, 768, 1024, 1280, 1440 y 1920 px: sin desbordamiento horizontal.
- Comparación visual con la captura de Figma a 1280 px: posiciones y tamaños equivalentes.
- Dos instancias en la misma página: sin desbordamiento.

## Pendiente

- Probar en la tienda de desarrollo con `shopify theme dev`.
- Comprobar los settings en el editor de temas.
- Probar con una imagen y un producto elegidos en los settings.

## Limitaciones

- El plan Starter de Figma limita las llamadas MCP a 20 al mes.
- La etiqueta `{% block %}` está en vista previa para desarrolladores.

## Resultado

Bloque implementado y validado fuera de la tienda; falta la prueba en Shopify.
