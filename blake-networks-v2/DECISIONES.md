# DECISIONES

## Sin proyectos de clientes y "más de 100 clientes"

Los clientes de los dos proyectos que se mostraban no quieren que se comparta su trabajo. El cliente (titular del negocio) pidió quitarlos y destacar que ha trabajado con más de 100 clientes.

50. **La web ya no muestra ningún proyecto ni cliente concreto.** Se quitaron las capturas del hero y la sección "Trabajo". También se borraron las imágenes de la web, de las instantáneas y de los documentos (nombres y enlaces).
51. **"Más de 100 clientes" es un dato que aporta el titular,** que confirma que es cierto. Yo no puedo comprobarlo. Aparece en el hero (el "+100" grande), en la sección "Clientes", en la descripción para buscadores y en Open Graph. Si en algún momento hay que justificarlo ante un cliente o un organismo, conviene tener a mano el listado.
52. **Sección "Trabajo" sustituida por "Clientes":** un bloque oscuro con "Más de 100 clientes ya tienen su web" y el "+100" en grande, y el botón de presupuesto. La navegación pasa de "Trabajo" a "Clientes" y el segundo botón del hero, de "Ver trabajos" a "Ver precios".
53. **El texto no dice dónde están los clientes ni de qué sector.** El titular solo dijo que son más de 100; "Negocios de todo tipo" es lo más específico que puedo afirmar.
54. **Lo que no he tocado:** la web antigua de la raíz del repositorio y el historial de Git siguen conteniendo los nombres y las capturas. El repositorio es público. Para que dejen de ser visibles hay que hacerlo privado (y, si se quiere borrar del historial, reescribirlo, algo que no hago sin permiso). Ver `INFORME.md`.

---

## Sin oferta Cyber Monday e inglés por defecto con cambio a español

El cliente pidió quitar la oferta Cyber Monday y que la web esté en inglés con opción de cambiar a español.

55. **La oferta Cyber Monday se ha quitado entera:** barra superior, etiqueta del hero, tarjeta de oferta en Precios, precio tachado, azul de oferta (`#2563EB`) y su botón. Los precios vuelven a ser "desde 400 €" y "25 € al mes". Se eliminó también el código que la controlaba (`promoActive` y los precios de oferta en `CONFIG`).
56. **Dos páginas reales, no un texto que cambia con JavaScript:** inglés en `/` y español en `/es/`. Motivos: se ven completas sin JS, los buscadores indexan los dos idiomas (cada uno con `canonical` y `hreflang`), los lectores de pantalla usan la pronunciación correcta (`lang`) y no hay parpadeo de idioma. El precio es mantener los textos en dos archivos; el README explica cómo.
57. **Inglés por defecto,** como se pidió. No se detecta el idioma del navegador: quien llega sin haber elegido nunca ve español salvo que lo pida.
58. **El botón de idioma muestra el idioma al que cambias, escrito en ese idioma** ("Español" en la página inglesa, "English" en la española). Está en el menú de la cabecera y en el menú móvil. Funciona como un enlace normal, así que va sin JavaScript.
59. **Se recuerda la elección** (`localStorage`, `bn-lang`). Solo se usa para llevar a quien eligió español de `/` a `/es/`. Los enlaces directos a `/es/` nunca se redirigen, y si el navegador bloquea el almacenamiento no pasa nada. Al cambiar de idioma estando en una sección se llega a la sección equivalente.
60. **Anclas traducidas** (`#pricing` en inglés, `#precios` en español), para que las direcciones se lean en el idioma de cada página.
61. **Traducción propia del contenido,** con el mismo tono directo y en segunda persona ("you"). Se generó desde el español con un diccionario que obliga a que cada frase exista, y una comprobación automática busca español residual en la página inglesa. Las palabras "café/cafés" llevan tilde en inglés y se aceptan. Conviene que una persona nativa la lea antes de dar la web por buena.
62. **El formulario conserva los nombres de campo en español** (`nombre`, `contacto`, `tipo`, `presupuesto`, `mensaje`) en los dos idiomas para que el destino reciba siempre las mismas claves, y añade `idioma` ("en" o "es") para saber en qué idioma escribió la persona.
63. **Textos legales en los dos idiomas.** Siguen siendo genéricos y con `noindex`; las traducciones no sustituyen la revisión de una persona experta (ver `INFORME.md`).
64. **Dirección base `https://blakenetworks.eu`** en `canonical`, `hreflang`, Open Graph, JSON-LD, `sitemap.xml` y `robots.txt`: es el sitio principal que aparece en Netlify. Antes apuntaban a `websfgh.netlify.app`. **[Confirmar]** que es el dominio definitivo.
65. **La 404 es bilingüe** (inglés con enlace a español), porque Netlify la sirve en cualquier ruta inexistente y no sabe en qué idioma estaba la persona.

---

## Sin proyectos de clientes y "más de 100 clientes"

Los clientes de los dos proyectos que se mostraban no quieren que se comparta su trabajo. El cliente (titular del negocio) pidió quitarlos y destacar que ha trabajado con más de 100 clientes.

50. **La web ya no muestra ningún proyecto ni cliente concreto.** Se quitaron las capturas del hero y la sección "Trabajo". También se borraron las imágenes de la web, de las instantáneas y de los documentos (nombres y enlaces).
51. **"Más de 100 clientes" es un dato que aporta el titular,** que confirma que es cierto. Yo no puedo comprobarlo. Aparece en el hero (el "+100" grande), en la sección "Clientes", en la descripción para buscadores y en Open Graph. Si en algún momento hay que justificarlo ante un cliente o un organismo, conviene tener a mano el listado.
52. **Sección "Trabajo" sustituida por "Clientes":** un bloque oscuro con "Más de 100 clientes ya tienen su web" y el "+100" en grande, y el botón de presupuesto. La navegación pasa de "Trabajo" a "Clientes" y el segundo botón del hero, de "Ver trabajos" a "Ver precios".
53. **El texto no dice dónde están los clientes ni de qué sector.** El titular solo dijo que son más de 100; "Negocios de todo tipo" es lo más específico que puedo afirmar.
54. **Lo que no he tocado:** la web antigua de la raíz del repositorio y el historial de Git siguen conteniendo los nombres y las capturas. El repositorio es público. Para que dejen de ser visibles hay que hacerlo privado (y, si se quiere borrar del historial, reescribirlo, algo que no hago sin permiso). Ver `INFORME.md`.

---

## Oferta Cyber Monday

El cliente pidió una oferta visible y prioritaria. Decisiones:

41. **Se controla desde `CONFIG`** (`promoActive`, `precioOriginal`, `precioOferta`, `mantenimiento`) como se pidió. Todos los precios de la página salen de ahí: tarjeta de oferta, tarjeta de servicios, tabla, subtítulo del hero y mantenimiento. Con `promoActive = false`, los elementos de oferta se quitan del documento y la cabecera sube.
42. **Barra fija de 48 px, no se puede cerrar,** con el azul `#2563EB` pedido, texto blanco en negrita de 16 px. La cabecera queda fija justo debajo (variable `--promo-h`) y el menú móvil la respeta. "Escríbenos hoy por Instagram" es un enlace al Instagram.
43. **Desviación: 14 px por debajo de 480 px de ancho.** A 16 px el texto necesita tres líneas en móvil y no cabe en 48 px. Con 14 px cabe en dos líneas de 360 a 479 px. De 480 px en adelante es de 16 px.
44. **El azul de oferta no sale del logo.** Se reserva solo a la oferta (barra, etiqueta, recuadro de la tarjeta y su botón) para que destaque sobre el azul petróleo. Ver `DIRECCION.md`.
45. **En Precios hay una tarjeta nueva de oferta,** porque esa sección era una tabla comparativa y la tarjeta que se pedía no existía. Va encima de la tabla. Su botón es el más grande de la página y el único en azul de oferta, con un aro que pulsa despacio (solo si no hay preferencia de movimiento reducido).
46. **Por defecto el HTML trae la oferta activada,** igual que `CONFIG`. Sin JavaScript se ve la oferta con 200 €; con JavaScript manda `CONFIG`.
47. **Buscadores y datos estructurados siguen en "desde 400 €"** (descripción, Open Graph y JSON-LD), para no publicar como precio habitual el de una oferta temporal.
48. **La oferta no caduca sola.** No pediste fecha de fin, así que no la añadí; hay que poner `promoActive = false` cuando termine.
49. **El 400 € tachado tiene que ser el precio real anterior.** En España, anunciar una rebaja exige que el precio anterior sea real. Conviene confirmarlo y, si se quiere, indicar hasta cuándo dura la oferta (ver `INFORME.md`).

---

## Rediseño con la identidad del logo

El cliente vio la primera versión y pidió: usar los colores de su logo (blanco y azul), un aspecto más moderno y con más movimiento, **ningún placeholder** (ni marcadores ni webs de ejemplo) y nada de pagos con Stripe. Aportó tres imágenes: el logo (dos versiones) y un degradado azul. Estas decisiones **sustituyen** a las de dirección de arte y movimiento más abajo cuando se contradicen.

30. **Paleta y degradado tomados de las imágenes del cliente.** Aqua del logo (`#D0F1ED`), azul petróleo (`#04647B`, `#24889E`) y azul casi negro (`#020711`) del degradado. Sustituyen al crema, la tinta y la arcilla anteriores.
31. **Logo vectorizado** (siete elipses ajustadas con un 99 % de coincidencia), para usarlo nítido y animar cada pieza. No uso las imágenes originales: una llevaba el cuadriculado de transparencia pintado.
32. **Una sola fuente, Manrope**, en lugar de Instrument Serif más Instrument Sans. Más moderna sobre degradados y más ligera (25 KB). Se retiraron las fuentes antiguas.
33. **Más movimiento, pero sin mover la página sola.** El cliente pidió más movimiento y antes había rechazado el desplazamiento automático. Lo resuelvo así: ambiente muy lento (logo, luz, ventanas del hero) y respuestas a acciones del visitante (puntero, scroll, clic). Sigue sin haber scroll suave, paralaje con el scroll, marquesina ni carruseles. Detalle en `DIRECCION.md`.
34. **Sin placeholders.** Eliminé:
    - la maqueta "Así quedaría tu web" y sus webs de ejemplo (Casa Ejemplo, etc.): en su lugar, las dos capturas reales en el hero;
    - todos los marcadores `[PENDIENTE]` de la interfaz;
    - la sección "Quién está detrás", que era solo un hueco (se puede añadir cuando haya foto y nombre);
    - los dos huecos de casos, sustituidos por una banda "¿Quieres ser el próximo?" con el botón de presupuesto;
    - la forma de pago, el IVA, el importe del dominio y la política de devolución: no los afirmo ni los dejo como hueco.
35. **Precio del paquete para negocio local: "Presupuesto a medida"** en vez de un precio inventado o un marcador. Es verdad hoy y no promete nada.
36. **Sin pagos.** La web no procesa pagos ni usa Stripe: la forma de cobro se acuerda en el presupuesto. Solo quedan "Pago único" y "Mensual" como descripción del tipo de precio.
37. **Email:** si `CONFIG.email` está vacío, no se muestra nada. No hay marcador.
38. **Textos legales sin datos fiscales.** Quité las etiquetas "provisional" y los huecos, pero **no inventé** NIF, domicilio ni titular. Las páginas tienen texto genérico correcto y siguen con `noindex`. Antes de usar la web para captar clientes, hay que completarlas con una persona experta (ver `INFORME.md`).
39. **Estilos por JavaScript con la política de seguridad estricta.** No hay estilos en línea en el HTML (el CSP los bloquea); el JS solo usa variables CSS por la API del navegador, que sí está permitida. Lo comprobé sirviendo la web con las cabeceras de `netlify.toml`: sin errores.
40. **Publicación:** `netlify.toml` está en la raíz del repositorio con `publish = "blake-networks-v2"` y oculta `/snapshots` y los `.md`. Netlify despliega producción desde la rama de trabajo actual.

---

Decisiones que tomé sin preguntar, con su motivo. Las que dependen de un dato del dueño están marcadas **[Confirmar]**.

## Proyecto y herramientas

1. **Ruta del proyecto: `/home/user/blake/blake-networks-v2/`.** El encargo sugería `/home/claude/...`, pero solo la carpeta del repositorio es visible desde la app y se puede subir a Git. La web anterior sigue intacta en la raíz del repositorio.
2. **Red del entorno.** Para poder visitar webs de referencia tuve que ampliar la lista de dominios permitidos del entorno personal `blake` (máximo 20 a la vez): dos rondas de ajustes, con aprobación en cada una. El efecto práctico es que visité 19 sitios y no 30+ (ver `REFERENCIAS.md`).
3. **No hice despliegue ni envié nada.** Los tests de formulario usaron un servidor falso dentro del navegador de pruebas.

## Dirección de arte

4. **Concepto cálido (crema, tinta azul, arcilla) en lugar del azul y blanco roto de la versión anterior.** El encargo pedía "cálido o contenido, no corporativo frío". Mantengo el azul marino como tinta del texto, así hay continuidad con la marca anterior.
5. **Fuentes autohospedadas (ahora Manrope, licencia OFL), no desde Google Fonts.** Motivos: velocidad, ninguna petición a terceros (en España cargar fuentes desde Google sin consentimiento es un riesgo de privacidad conocido) y control de versión. Vienen del paquete oficial `@fontsource` de npm; incluyo las licencias en `assets/fonts/`. Solo el subconjunto latino (cubre tildes, ñ, ¿ y ¡).
6. **Serif de titulares condensada y grande.** Da identidad sin fotografía, que es lo que no tengo.
7. **Sin sombras salvo dos** (maqueta del hero, cabecera con scroll). Lo demás se separa con borde o cambio de fondo.

## Movimiento: qué eliminé y por qué

8. **"Efecto de desplazamiento automático" interpretado de forma amplia.** El encargo no dice cuál es. Eliminé todo lo que mueve la página o su contenido sin que el visitante lo pida: `scroll-behavior: smooth` (los enlaces ancla saltan directamente, con `scroll-padding` para no quedar tapados por la cabecera), paralaje, marquesina, carrusel con flechas y capturas que se desplazaban solas al pasar el ratón. **[Confirmar]** que ese era el efecto.
9. **Lo que sí se mueve tiene función:** cambio de pestaña en la maqueta (240 ms), apertura de preguntas, estados del formulario y aparición de bloques al hacer scroll (12 px, 480 ms, solo con JS y sin preferencia de movimiento reducido). Nunca queda contenido oculto si el JS falla: la clase de ocultación solo se activa si el JS funciona y hay un respaldo.

## Contenido y precios

10. **Precios.** El único precio real que tenía es "desde 400 €" (web de restaurante) y "25 €/mes" (mantenimiento), de la versión anterior. Los mantengo, dentro de una presentación de paquetes con jerarquía propia (no la tarjeta antigua). El precio del paquete B queda **[PENDIENTE]**. Tampoco afirmo si llevan IVA.
11. **Plazos orientativos** (2-3 semanas, 2-4 semanas, pasos del proceso). Son una estimación razonable para webs sencillas, no datos del dueño. Aparecen siempre como "orientativos". **[Confirmar]**
12. **Compromisos redactados como supuestos:** el dominio es del cliente, una ronda de cambios incluida, hosting incluido solo con el mantenimiento, ningún compromiso de permanencia (de hecho no lo nombro). **[Confirmar]**
13. **Kit Digital (ayuda pública) no se menciona.** Vi que un competidor lo usa como gancho, pero no sé si Blake lo ofrece ni si la ayuda sigue vigente. Si se ofrece, merece una sección propia.
14. **(Sustituida por la decisión 50.)** Antes se mostraban dos proyectos de clientes con capturas.
15. **Dos huecos `[PENDIENTE]` más** para casos futuros, diseñados con borde discontinuo y etiqueta ámbar para que se vean como pendientes y no como un error.
16. **Sin reseñas, testimonios, cifras ni logos de clientes.** En ninguna parte.
17. **Tratamiento de tú** en todo el sitio, incluido el formulario y los mensajes de error.
18. **Titular del hero:** "Webs para negocios de Mallorca que hacen que te escriban." Promete un resultado que entiende cualquier dueño de negocio (que lo contacten). No promete cifras.
19. **Maqueta del hero con tres variantes** (restaurante, cafetería, servicios) hecha en HTML y CSS, rotulada como ejemplo con una etiqueta visible. Los textos de la maqueta son genéricos ("Casa Ejemplo", "Calle de Ejemplo, 1") y no pueden confundirse con un cliente real.

## Formulario

20. **Modo de prueba por defecto.** Con `formEndpoint` vacío valida y avisa de que no envía nada. Nunca muestra un éxito falso.
21. **Un solo campo "Email o teléfono"** en lugar de dos campos: menos fricción, y el encargo lo permitía. Se valida como email o como teléfono de 9 a 15 cifras.
22. **Botón de envío desactivado en HTML y activado por JS**, para que sin JavaScript no se pueda enviar a ninguna parte por accidente. Hay aviso con `<noscript>`.
23. **Campo señuelo antispam** (`web`): si alguien lo rellena, se finge éxito y no se envía.

## Legal y SEO

24. **Páginas de aviso legal y privacidad provisionales,** con `noindex` y con una etiqueta "Texto provisional" visible. No están en el sitemap. Antes de publicar, deben rellenarse con datos reales y revisarse por una persona experta. Por eso Lighthouse les da 63 en SEO: es intencionado.
25. **Sin banner de cookies** porque la web no usa cookies ni analítica ni servicios externos. Si se añade analítica o el formulario pasa por un tercero, hay que revisarlo.
26. **URL canónica `https://websfgh.netlify.app/`** (la que indicaste). `sitemap.xml`, `robots.txt` y JSON-LD la usan.
27. **JSON-LD:** `LocalBusiness` con ciudad y enlace a Instagram, sin dirección ni teléfono, y tres `Service` (el de restaurante con precio mínimo 400 €, el de mantenimiento con 25 €/mes, el de negocio local sin precio porque está pendiente).
28. **CSP estricta en `netlify.toml`** con hash para el único script en línea. Obliga a no usar estilos ni scripts en línea.

## Imágenes

29. **WebP a 960 px de ancho** para las dos capturas. En pantallas muy densas se verán algo blandas porque ya son capturas de otras webs; la solución buena es pedir a los clientes capturas de mayor resolución o hacer nuevas a 2x.

## Carpetas y logos

66. **Carpetas de cristal** con `backdrop-filter` y un respaldo opaco para navegadores sin soporte. La pestaña lleva el dato corto (público o duración).
67. **Tira de logos vacía por defecto.** Solo se muestra si `CONFIG.clientLogos` tiene entradas `{name, src, url?}`. Motivo: dos clientes anteriores no quisieron aparecer, así que solo se ponen logos con permiso por escrito.
68. **Los números 01-05 del proceso son decorativos** (`aria-hidden`), por eso quedan fuera de la medición de contraste.
