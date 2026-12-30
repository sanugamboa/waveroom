# Landing de producto

Asigna la plantilla de página `wave-landing` a la página Audífonos. En el editor de temas, abre esa plantilla y selecciona **Wave landing**. Elige el producto y ajusta el banner, las tarjetas y el cierre. El menú del encabezado debe enlazar a la página creada.

Los ajustes del editor son comunes a todas las páginas con esta plantilla. Para personalizar una página concreta, crea definiciones de metacampos de **Páginas** con el espacio de nombres `waveroom` y rellena los valores en esa página. Cada valor tiene prioridad sobre su ajuste compartido. Los campos vacíos heredan los valores del editor.

| Claves | Tipo |
| --- | --- |
| product | Referencia a un producto |
| image, image_mobile | Archivo de imagen individual |
| image_alt, eyebrow, heading, heading_accent | Texto de una línea |
| text | Texto multilínea |
| button_label, counter, featured_label, featured_title | Texto de una línea |
| kicker, headline | Texto de una línea |
| value_1, title_1, detail_1 | Texto de una línea por campo. Repetir con sufijos _2 y _3 |
| cta, action | Texto de una línea |

Para una segunda página, cambia al menos el producto, las imágenes, las especificaciones y los textos que mencionan Wave 01. Por ejemplo, usa `waveroom.heading` para el título y `waveroom.value_1` para el primer dato destacado.

Los botones enlazan al producto elegido. Si falta, se busca el producto con identificador `audifonos` y, si tampoco existe, se enlaza al catálogo. El nombre del producto real tiene prioridad sobre `featured_title`. La fotografía predeterminada es la del diseño de audífonos.

## Menú principal

La plantilla de página es `templates/page.wave-landing.json`. La colección predeterminada usa `templates/collection.json`. Ambas usan el layout general, `layout/theme.liquid`.

En el menú principal de Shopify, enlaza **Catálogo** a todos los productos y **Audífonos** a la página con la plantilla `wave-landing`. Los enlaces directos se conservan aunque el identificador sea diferente. Si el menú aún usa anclas, la cabecera resuelve `#catalogo` al catálogo y `#audifonos` a la página con identificador `audifonos` cuando existe.
