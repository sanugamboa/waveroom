# MCP-002: settings editables del hero

- **Fecha:** 2026-12-30
- **Objetivo:** que los textos y la imagen del hero se editen desde el editor de temas de Shopify.
- **Punto de partida:** MCP-001. El bloque tenía settings, pero una guía externa indica que el editor no los muestra cuando el bloque se llama con `{% block %}` desde una plantilla Liquid. No se comprobó en la tienda.

## Solución

El hero pasó de bloque Liquid a sección con plantilla JSON.

| Antes | Ahora |
|---|---|
| `blocks/wave-hero.liquid` | `sections/wave-hero.liquid` |
| `templates/index.wave.liquid` | `templates/index.wave.json` |

También cambió `assets/wave-hero.css`. No se modificó ningún archivo original del tema.

`AGENTS.md` (Skeleton) prohíbe secciones, plantillas JSON y presets. Es una excepción deliberada para que el contenido sea editable.

## Servidores y herramientas MCP

| Servidor | Herramienta | Resultado |
|---|---|---|
| Shopify Dev MCP 1.19.8 | `validate_theme` | Los 2 archivos son válidos |

No se usó Figma MCP. El Shopify Dev MCP se ejecutó en el entorno en la nube de Claude, sobre una copia del tema.

## Validaciones

- Theme Check: 28 archivos, sin errores.
- Render local sin desbordamiento horizontal: valores por defecto de 320 a 1920 px; textos cambiados, campos vacíos y textos largos en 375, 768 y 1280 px.
- Con los valores por defecto, las medidas a 1280 px son las mismas que en MCP-001.

## Error encontrado

`shopify theme dev` rechazó `templates/index.wave.json`: "El tipo de sección 'wave-hero' no hace referencia a una sección de archivo existente". El registro del CLI no muestra ningún intento de subir `sections/wave-hero.liquid`.

- **Causa probable:** la carpeta `sections/` se creó con el servidor ya iniciado y el CLI no la vigilaba.
- **Solución:** reiniciar `shopify theme dev`. Tras el reinicio, `/?view=wave` responde con código 200 y el error no vuelve a aparecer en el registro del CLI.

## Limitación identificada

`validate_theme` y Theme Check dieron por válido el bloque de MCP-001: comprueban el código, no si el editor muestra los settings.

## Comprobación en la tienda

- El editor de temas guardó los settings: `templates/index.wave.json` contiene ahora sus valores y un producto destacado (`audifonos`) elegido por el usuario.
- La página del producto (`/products/audifonos`) responde con código 200.
- El usuario dio la prueba por superada.

## Sin comprobar

- Elegir una imagen propia en los settings.

## Resultado

Prueba superada: el hero se muestra en la tienda de desarrollo y se edita desde el editor de temas.
