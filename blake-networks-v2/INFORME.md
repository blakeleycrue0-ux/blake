# INFORME

## Resumen

1. La oferta Cyber Monday se ha quitado entera: barra, etiqueta del hero, tarjeta de oferta, precio tachado y el azul de oferta. Los precios vuelven a "desde 400 €" y 25 € al mes.
2. La web está **en inglés por defecto** (`/`) y tiene una versión completa **en español** (`/es/`), con un botón de idioma en la cabecera y en el menú móvil.
3. El idioma elegido se recuerda y el cambio te lleva a la misma sección en el otro idioma. Cada página tiene su título, descripción, `canonical` y `hreflang`, y funciona sin JavaScript.
4. Medido en local: 70 comprobaciones de idioma y navegación, 13 de pulido por idioma, contraste real sin ningún texto bajo el mínimo, Lighthouse 100/100/100/100 en las dos páginas y sin errores con la política de seguridad real.
5. Pendiente de ti: que una persona nativa lea el inglés, conectar el formulario, completar los datos fiscales de los textos legales y confirmar el dominio base (`blakenetworks.eu`).

## Esta actualización: sin oferta, en inglés y con cambio a español

| Antes | Ahora |
| --- | --- |
| Barra azul fija con la oferta, etiqueta, tarjeta de oferta y precio tachado | Nada de eso. Precio "desde 400 €" / "from €400" |
| Una sola página en español | Dos páginas: inglés en `/` (por defecto) y español en `/es/` |
| Menú: Servicios, Clientes, Precios, Preguntas | EN: Services, Clients, Pricing, FAQ · ES: Servicios, Clientes, Precios, Preguntas |
| Sin selector de idioma | Botón "Español" / "English" en la cabecera y en el menú móvil |
| Legal solo en español | Legal en los dos idiomas (`/privacy.html`, `/legal-notice.html` y `/es/...`) |
| Dirección base `websfgh.netlify.app` en SEO | `https://blakenetworks.eu`, con `hreflang` y sitemap de las dos páginas |

**Cómo funciona el cambio de idioma**
- Es un enlace normal a la otra página, así que va incluso sin JavaScript.
- **Se recuerda la elección:** quien elige español y vuelve a entrar por `/` llega a `/es/`. Los enlaces directos a `/es/` nunca se redirigen. Si el navegador bloquea el almacenamiento (modo privado), el cambio sigue funcionando.
- **Conserva la sección:** estando en `/#pricing`, el botón lleva a `/es/#precios`.
- **Inglés por defecto:** no se detecta el idioma del navegador; quien llega por primera vez ve inglés y puede cambiar.

**Para mantener los dos idiomas** hay que editar `index.html` y `es/index.html` a la vez (misma estructura). Los textos que escribe el JavaScript (errores del formulario, "Menu"/"Menú", formato de precios) están en `STR` de `js/main.js`. El `README.md` explica cómo añadir un tercer idioma.

## Ruta y cómo previsualizar

- **Proyecto:** `/home/user/blake/blake-networks-v2/`
- **Último snapshot estable:** `/home/user/blake/blake-networks-v2/snapshots/09-ingles-espanol/` (anteriores: `08-sin-proyectos`, con oferta y en español, y `07-cyber-monday`).

```bash
cd blake-networks-v2
python3 -m http.server 8123
```

Abre http://127.0.0.1:8123/ (inglés) y http://127.0.0.1:8123/es/ (español). Hay que usar un servidor; abrir el archivo directamente bloquea la fuente.

**Publicación (Netlify):** el `netlify.toml` de la raíz del repositorio publica la carpeta `blake-networks-v2`. El despliegue de producción sale de la rama `claude/beautiful-bardeen-5rwwn5`: cada push a esa rama actualiza la web. `main` no tiene los últimos cambios.

## Pruebas realizadas

- **70 comprobaciones de idioma y navegación:** por cada idioma, `lang`, título, `canonical`, `hreflang`, JSON-LD, menú, titular, botón de idioma, ausencia total de la oferta, formato de precios, enlaces legales de su idioma, errores del formulario en su idioma (incluido modo de prueba, éxito y envío con el campo `idioma`), menú móvil con foco atrapado, encabezados sin saltos, anclas, y sin scroll suave. Además: cambio de idioma con conservación de la sección, memoria de la elección, redirección de `/` a `/es/`, respeto a los enlaces directos, `localStorage` bloqueado, web sin JavaScript, las cuatro páginas legales y la 404.
- **Sin español en la página inglesa:** comprobación automática de texto y atributos accesibles (el botón "Español" es la única excepción, a propósito).
- **13 pruebas de pulido por idioma:** sin desbordamiento de 360 a 1440 px, objetivos táctiles de 44 px, sin JavaScript todo se ve, con movimiento reducido nada queda oculto.
- **Contraste real sobre los degradados:** 197 textos en inglés y 196 en español en escritorio (192 y 191 en móvil), ninguno bajo el mínimo.
- **Lighthouse 13.6 (local):** inglés y español, móvil y escritorio, 100 en rendimiento, accesibilidad, buenas prácticas y SEO.
- **Política de seguridad real:** las cinco páginas probadas con las cabeceras de `netlify.toml`, sin errores.
- **HTML válido** en las siete páginas y **sitemap** XML válido con 2 URLs y 6 enlaces `hreflang`.
- **Errores que encontré y corregí:** el enlace "FAQ" del menú medía 29 px de ancho (mínimo táctil 44), y la máscara de la animación del titular recortaba la "y" de "you.".
- **Peso (sin comprimir / gzip):** HTML 30 KB / 7 KB por página, CSS 34 KB / 8 KB, JS 13 KB / 5 KB, fuente 29 KB, imágenes 0,8 KB.

## Contenido pendiente que necesita datos reales

| Dato | Efecto hoy |
| --- | --- |
| **Revisión del inglés por una persona nativa** | La traducción es mía, con el mismo tono directo. Conviene que alguien la lea antes de darla por buena, sobre todo los textos legales. |
| Datos fiscales del titular (nombre o razón social, NIF, domicilio) | **Faltan en el aviso legal y la política de privacidad, en los dos idiomas.** Son obligatorios para ofrecer servicios en España. No los inventé. |
| Revisión de los textos legales por una persona experta | Son genéricos y llevan `noindex`. |
| Destino del formulario (Netlify Forms o Supabase) | Sigue en modo de prueba: **no recibirás solicitudes** hasta conectarlo. Guía en `README.md`. |
| Confirmar `blakenetworks.eu` como dominio definitivo | Está en `canonical`, `hreflang`, Open Graph, JSON-LD, `sitemap.xml` y `robots.txt`. |
| Precio "desde" del paquete para negocio local | Dice "Presupuesto a medida" / "Custom quote". |
| Email de contacto | No se muestra. Se activa poniéndolo en `CONFIG`. |
| Teléfono o WhatsApp, si se quiere ofrecer | No existe en la web; solo formulario e Instagram. |

**Supuestos míos que debes confirmar** (en `DECISIONES.md`): plazos orientativos, que el dominio es del cliente, una ronda de cambios incluida, hosting incluido solo con mantenimiento. Y la cifra "más de 100 clientes", que aportas tú y yo no puedo comprobar.

## Problemas abiertos, con prioridad

| Prioridad | Problema |
| --- | --- |
| Alta | **El formulario no está conectado:** hasta elegir destino, las solicitudes no llegan a ningún sitio. Con la web pública, quien lo rellene verá un aviso de modo de prueba. |
| Alta | **Faltan los datos fiscales en los textos legales** antes de captar clientes. |
| Alta | **Los nombres y capturas de los dos clientes que se retiraron siguen visibles en GitHub,** que es público: en el historial de Git y en la web antigua de la raíz del repositorio. Lo más sencillo es hacer el repositorio privado. Borrarlos del historial exige reescribirlo, y no lo hago sin tu permiso. |
| Media | Si alguien entra por un enlace antiguo con ancla en español (`/#precios`), se queda en la página inglesa sin esa sección, porque la ancla en inglés es `#pricing`. Es un caso poco probable. |
| Media | No he visto las animaciones en movimiento, solo en capturas. Comprobé por código que están aplicadas y que no rompen nada. |
| Media | Sin probar en Safari de iOS ni en Firefox (el entorno solo trae Chromium). |
| Media | Sin prueba con lector de pantalla ni con personas reales. |
| Media | Sin un listado a mano que respalde "más de 100 clientes", la cifra no se puede justificar si alguien la cuestiona. |
| Media | Producción se despliega desde mi rama de trabajo, no desde `main`; `main` no tiene los cambios recientes. |
| Baja | Cada cambio de texto hay que hacerlo en dos archivos. |
| Baja | Falta una imagen propia para compartir en redes (`og:image`). |
| Baja | Lighthouse se midió contra un servidor local; los tiempos reales dependerán de Netlify. |
| Baja | No pude abrir `blakenetworks.eu` ni el enlace de Instagram desde aquí. |

## Última actualización: carpetas y logos

- Servicios y proceso ahora son carpetas de cristal con pestaña, como en tu segunda imagen de referencia.
- Hay una tira de logos de clientes bajo la portada, como en la primera imagen. Está oculta porque no tengo ningún logo: no he inventado ninguno.
- Para activarla necesito los logos y los nombres, y confirmar que esos clientes dejan mostrarlos (con los dos anteriores no fue posible). Instrucciones en `README.md`, sección "Logos de clientes".
- Comprobado: idiomas, pulido, contraste (0 fallos) y la tira con logos falsos solo en una prueba. No he visto las animaciones en movimiento ni probado Safari/Firefox.

## Cambios hechos en el entorno de trabajo

Para visitar webs de referencia creé un entorno personal llamado `blake` asociado a este repositorio y ajusté su lista de dominios permitidos dos veces. Puedes revisarlo o borrarlo en la configuración de entornos de Claude Code. No se guardó ninguna credencial.

## Otros documentos

`REFERENCIAS.md` (investigación de referencias), `DIRECCION.md` (arte, contraste y movimiento), `CONTENIDO.md` (texto original en español), `DECISIONES.md` (55 a 65: esta actualización), `CHANGELOG.md`, `REVISION.md` (de una versión anterior), `README.md`.
