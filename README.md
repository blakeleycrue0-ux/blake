# Blake Networks

Web de una sola página en HTML, CSS y JavaScript sin dependencias (solo la fuente Inter de Google Fonts).
Para verla, abre `index.html` en el navegador o sirve la carpeta con cualquier servidor estático.

## Cómo cambiar textos, precios y la barra de anuncio

Todo lo editable está en el bloque `CONFIG` al inicio de `js/main.js`:

| Clave | Qué cambia |
| --- | --- |
| `announcement` | Texto de la barra superior. Vacío (`""`) la oculta. |
| `prices.web` | Precio de la web sencilla de restaurante. |
| `prices.maintenance` | Precio del mantenimiento mensual. |
| `instagram` | Enlace de Instagram (botón de contacto y pie). |
| `email` | Email de contacto. Vacío oculta el bloque; con valor aparece como enlace `mailto:`. |

Los mismos valores están escritos también en `index.html`, para que la web se vea completa sin JavaScript.
Si cambias un precio o el texto de la barra, cámbialo en los dos sitios.

El resto de textos (servicios, proyectos, etc.) se editan directamente en `index.html`.
Los colores y tamaños están como variables al inicio de `css/styles.css`.
`assets/` contiene dos capturas reales de las webs de Femenino Santa Ponsa CF y Universal Grass (usadas en el hero y en Trabajos). Para cambiarlas, sustituye `ffsp.jpg` y `universalgrass.jpg` por otras de 1280 px de ancho.
