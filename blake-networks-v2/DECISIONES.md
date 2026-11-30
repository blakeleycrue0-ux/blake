# DECISIONES

Decisiones que tomé sin preguntar, con su motivo. Las que dependen de un dato del dueño están marcadas **[Confirmar]**.

## Proyecto y herramientas

1. **Ruta del proyecto: `/home/user/blake/blake-networks-v2/`.** El encargo sugería `/home/claude/...`, pero solo la carpeta del repositorio es visible desde la app y se puede subir a Git. La web anterior sigue intacta en la raíz del repositorio.
2. **Red del entorno.** Para poder visitar webs de referencia tuve que ampliar la lista de dominios permitidos del entorno personal `blake` (máximo 20 a la vez): dos rondas de ajustes, con aprobación en cada una. El efecto práctico es que visité 19 sitios y no 30+ (ver `REFERENCIAS.md`).
3. **No hice despliegue ni envié nada.** Los tests de formulario usaron un servidor falso dentro del navegador de pruebas.

## Dirección de arte

4. **Concepto cálido (crema, tinta azul, arcilla) en lugar del azul y blanco roto de la versión anterior.** El encargo pedía "cálido o contenido, no corporativo frío". Mantengo el azul marino como tinta del texto, así hay continuidad con la marca anterior.
5. **Fuentes autohospedadas (Instrument Serif e Instrument Sans, licencia OFL), no desde Google Fonts.** Motivos: velocidad, ninguna petición a terceros (en España cargar fuentes desde Google sin consentimiento es un riesgo de privacidad conocido) y control de versión. Vienen del paquete oficial `@fontsource` de npm; incluyo las licencias en `assets/fonts/`. Solo el subconjunto latino (cubre tildes, ñ, ¿ y ¡).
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
14. **Dos trabajos reales (Femenino Santa Ponça CF y Universal Grass)** con capturas hechas por mí desde las webs públicas. Son los dos únicos proyectos que me dio el cliente en el encargo anterior. **[Confirmar]** que ambos aceptan que se muestre su captura. La captura de Universal Grass incluye el teléfono de WhatsApp que ya publican.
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
