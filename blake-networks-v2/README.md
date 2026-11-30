# Blake Networks v2

Web de una página en HTML, CSS y JavaScript sin dependencias ni paso de compilación. Pensada para desplegarse tal cual en Netlify. **No se ha desplegado nada.**

## Previsualizar en local

```bash
cd blake-networks-v2
python3 -m http.server 8123
```

Abre http://127.0.0.1:8123/. Hay que usar un servidor (no abrir `index.html` con doble clic) porque las fuentes se precargan con CORS.

## Estructura

```
index.html          Página principal
aviso-legal.html    Texto provisional (noindex hasta que esté revisado)
privacidad.html     Texto provisional (noindex hasta que esté revisado)
css/styles.css      Tokens, base y todas las secciones
js/main.js          Menú, titular en cascada, movimiento con el puntero, aparición al scroll, formulario
assets/fonts/       Manrope (OFL), autohospedada
assets/img/         Favicon con el logo y dos capturas de proyectos reales (WebP)
(netlify.toml)      Está en la raíz del repositorio: publica esta carpeta, define cabeceras y oculta /snapshots y los .md
404.html            Página de error
robots.txt, sitemap.xml
snapshots/          Copias de cada hito
```

## Qué editar y dónde

- **Textos:** directamente en `index.html`. El contenido de referencia está en `CONTENIDO.md`.
- **Datos que faltan:** la web ya no muestra marcadores. El paquete para negocio local dice "Presupuesto a medida" hasta que haya un precio "desde" (se cambia en `index.html`, en la tarjeta y en la tabla). Los textos legales son genéricos: faltan los datos fiscales del titular (ver `INFORME.md`).
- **Colores, tipografía, espaciado:** variables al inicio de `css/styles.css` (`:root`). El sistema, con la medida de contraste, está en `DIRECCION.md`.
- **Logo:** las siete elipses están definidas una vez como símbolo SVG al inicio de `index.html` (`#logo-mark`) y se reutilizan. En el hero y en la sección de contacto hay copias animadas.
- **Instagram y email:** bloque `CONFIG` al inicio de `js/main.js`. Con `email` vacío no se muestra ningún email; con valor, aparece como enlace `mailto:` en el bloque de contacto y en el pie.
- **Dominio:** la URL canónica, Open Graph, `sitemap.xml`, `robots.txt` y el JSON-LD usan `https://websfgh.netlify.app/`. Si cambia el dominio, sustitúyelo en esos cuatro sitios.

## Oferta Cyber Monday

Se controla desde `CONFIG` en `js/main.js`:

```js
promoActive: true,      // false = desaparece toda la oferta
precioOriginal: 400,
precioOferta: 200,
mantenimiento: 25       // sin descuento
```

- **Con `promoActive: true`:** barra azul fija arriba (48 px, no se puede cerrar), etiqueta "Cyber Monday · 50 % de descuento" encima del titular, y en Precios una tarjeta de la web para restaurante con el precio original tachado, el de oferta en grande, "Pago único · Oferta de hoy" y el botón "Pide presupuesto" en azul de acento. El precio de la tarjeta de Servicios, el de la tabla y el del subtítulo del hero también siguen la oferta.
- **Con `promoActive: false`:** la barra, la etiqueta, el precio tachado y "Oferta de hoy" desaparecen y se muestra "desde" + `precioOriginal`. La cabecera sube a lo más alto de la página.
- Los textos de la barra y de la etiqueta ("50 %", "Cyber Monday") están en `index.html`; si cambias el descuento o la fecha, cámbialos ahí (busca `data-promo`).
- **La oferta no caduca sola:** hay que poner `promoActive: false` cuando termine.
- La descripción para buscadores y los datos estructurados siguen diciendo "desde 400 €" (precio normal). Es intencionado: así no se publican como precio habitual los 200 € de una oferta temporal.

## Conectar el formulario

Ahora el formulario funciona en **modo de prueba**: valida y muestra un aviso, pero no envía nada, porque `CONFIG.formEndpoint` está vacío. Cuando decidas dónde recibirlo, rellena `formEndpoint` (y `formFormat`) en `js/main.js`:

**Opción A · Netlify Forms (la más simple, sin código de servidor).**
1. Añade `data-netlify="true" name="presupuesto"` a la etiqueta `<form id="form">` de `index.html` y un campo oculto `<input type="hidden" name="form-name" value="presupuesto">`.
2. En `js/main.js`: `formEndpoint: "/"` y `formFormat: "urlencoded"`.
3. Al desplegar, Netlify detecta el formulario y guarda los envíos en su panel. Cuidado: Netlify Forms es un servicio de terceros; hay que mencionarlo en la política de privacidad.

**Opción B · Supabase.** Solo si ya tienes un proyecto.
1. Crea una tabla `solicitudes` (nombre, contacto, tipo, presupuesto, mensaje, creado). Activa Row Level Security y una política que permita **solo `insert`** al rol anónimo.
2. `formEndpoint: "https://TU-PROYECTO.supabase.co/rest/v1/solicitudes"`, `formFormat: "json"`.
3. Para enviar la cabecera `apikey` hay que usar una pequeña función intermedia (Edge Function) que reciba el formulario y lo inserte: no pongas claves en el código de la web.

El formulario incluye un campo señuelo antispam (`web`) y límites de longitud. Antes de recibir datos reales, completa `privacidad.html`.

## Cabeceras de seguridad

`netlify.toml` (en la raíz del repositorio, no en esta carpeta) define una política CSP estricta. El `sha256` del script en línea de `index.html` (el que añade la clase `js`) debe coincidir: si cambias ese script, recalcula el hash. `connect-src` admite cualquier `https:` para no romper el endpoint del formulario; ciérralo al dominio concreto cuando lo tengas.

## Comprobaciones usadas

Pruebas automáticas con Playwright (formulario, pestañas, menú, anclas, sin JS, movimiento reducido, áreas táctiles) y Lighthouse 13.6 sobre servidor local. Resultados en `INFORME.md`.
