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
index.html          Página principal en inglés (idioma por defecto)
es/index.html       Página principal en español
privacy.html, legal-notice.html          Textos legales en inglés (noindex)
es/privacidad.html, es/aviso-legal.html  Textos legales en español (noindex)
css/styles.css      Tokens, base y todas las secciones
js/main.js          Menú, titular en cascada, movimiento con el puntero, aparición al scroll, formulario
assets/fonts/       Manrope (OFL), autohospedada
assets/img/         Favicon con el logo
(netlify.toml)      Está en la raíz del repositorio: publica esta carpeta, define cabeceras y oculta /snapshots y los .md
404.html            Página de error
robots.txt, sitemap.xml
snapshots/          Copias de cada hito
```

## Qué editar y dónde

- **Textos:** directamente en `index.html` (inglés) y `es/index.html` (español). El contenido de referencia está en `CONTENIDO.md`.
- **Datos que faltan:** la web ya no muestra marcadores. El paquete para negocio local dice "Presupuesto a medida" hasta que haya un precio "desde" (se cambia en `index.html`, en la tarjeta y en la tabla). Los textos legales son genéricos: faltan los datos fiscales del titular (ver `INFORME.md`).
- **Colores, tipografía, espaciado:** variables al inicio de `css/styles.css` (`:root`). El sistema, con la medida de contraste, está en `DIRECCION.md`.
- **Logo:** las siete elipses están definidas una vez como símbolo SVG al inicio de `index.html` (`#logo-mark`) y se reutilizan. En el hero y en la sección de contacto hay copias animadas.
- **Instagram y email:** bloque `CONFIG` al inicio de `js/main.js`. Con `email` vacío no se muestra ningún email; con valor, aparece como enlace `mailto:` en el bloque de contacto y en el pie.
- **Dominio:** la URL canónica, Open Graph, `sitemap.xml`, `robots.txt` y el JSON-LD usan `https://websfgh.netlify.app/`. Si cambia el dominio, sustitúyelo en esos cuatro sitios.

## Idiomas: inglés y español

Hay **una página por idioma**, no un texto que cambia con JavaScript: así se ve completa sin JS, los buscadores indexan los dos idiomas y los lectores de pantalla leen cada página con su acento.

| Idioma | Página | Legal |
| --- | --- | --- |
| Inglés (por defecto) | `/` (`index.html`) | `/privacy.html`, `/legal-notice.html` |
| Español | `/es/` (`es/index.html`) | `/es/privacidad.html`, `/es/aviso-legal.html` |

- **Cambiar de idioma:** el botón "Español" / "English" de la cabecera (y del menú móvil). Recuerda la elección: quien elige español entra por `/` y llega a `/es/`. Los enlaces directos a `/es/` nunca se redirigen. Si cambias de idioma estando en una sección (por ejemplo `#pricing`), llegas a la misma sección (`#precios`).
- **Mantenerlas a la vez:** cada cambio de texto hay que hacerlo en **las dos páginas** (`index.html` y `es/index.html`). Tienen la misma estructura, así que se compara fácil. Los textos que escribe el JavaScript (errores del formulario, "Menu"/"Menú", formato de precios) están en el objeto `STR` de `js/main.js`.
- **Anclas:** en inglés son `#services`, `#clients`, `#pricing`, `#faq`, `#quote`; en español `#servicios`, `#clientes`, `#precios`, `#preguntas`, `#presupuesto`.
- **SEO:** cada página tiene su título, descripción, `canonical` y `hreflang` (en, es y x-default), y el `sitemap.xml` lista las dos. La dirección base es `https://blakenetworks.eu`; si cambia, sustitúyela en `index.html`, `es/index.html`, `sitemap.xml` y `robots.txt`.
- **Un tercer idioma:** copia `es/index.html` a `de/index.html` (por ejemplo), traduce, añade su `hreflang` en todas las páginas y el idioma en `STR`.
- **Precios:** `CONFIG.precioDesde` y `CONFIG.mantenimiento` en `js/main.js` se muestran con el formato de cada idioma (`from €400` / `desde 400 €`).

## Logos de clientes
La tira bajo la portada está oculta. Para activarla, guarda cada logo en `assets/img/` (SVG o WebP, fondo transparente) y añádelo en `js/main.js`:

```js
clientLogos: [{ name: "Nombre", src: "/assets/img/nombre.svg", url: "https://..." }]
```

Pon solo logos de clientes que lo hayan permitido por escrito: dos clientes anteriores pidieron no aparecer.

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
