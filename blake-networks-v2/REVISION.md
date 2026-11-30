# REVISIÓN CON MIRADA NUEVA

> Esta revisión se hizo sobre la primera versión (crema y arcilla). Tras ella el cliente pidió el rediseño con los colores de su logo, sin placeholders: varios puntos ya no aplican (maqueta del hero, huecos `[PENDIENTE]`). La verificación del rediseño está en `CHANGELOG.md` e `INFORME.md`.

Me puse en el papel de una persona que dirige un bar-restaurante en Palma, busca "diseño web Mallorca" y llega a esta página sin conocer a Blake Networks. Hice el recorrido completo en escritorio (1440 px) y en móvil (390 px), con capturas y con pruebas automáticas de teclado, formulario y navegación.

**Qué es y qué no es esta revisión.** La hice yo, mirando capturas y ejecutando pruebas. No es una prueba con personas reales ni con lector de pantalla, ni con Safari o Firefox (el entorno solo trae Chromium). Sirve para encontrar fricciones obvias, no sustituye una prueba de usuario.

## Primera ronda: lo que me hizo dudar, aburrirme o no entender

| # | Qué noté | Prioridad | Estado |
| --- | --- | --- | --- |
| 1 | En escritorio, el titular grande (101 px) empujaba la maqueta "Así quedaría tu web" fuera de la primera pantalla. Veía una frase y mucho aire. | Alta | **Corregido.** Titular a 81 px; la maqueta se ve entera con los botones y los tres datos. |
| 2 | El móvil de la maqueta tenía medio cuerpo vacío (blanco), parecía roto. | Media | **Corregido.** Rellena todo el alto. |
| 3 | El plazo del paquete principal se partía mal ("Plazo orientativo: 2 a / 3 semanas"). | Baja | **Corregido.** Cada dato queda en una pieza. |
| 4 | En móvil, los dos huecos `[PENDIENTE]` de trabajos ocupaban pantalla y media de scroll con marcos vacíos. | Media | **Corregido.** Más compactos. |
| 5 | Con teclado, el logo, las pestañas de la maqueta y los enlaces del pie quedaban por debajo de 44 px de área táctil. | Media | **Corregido.** |
| 6 | El botón "Enviar solicitud" salía en salmón (color de sección oscura) sobre la tarjeta crema; parecía de otra web. | Baja | **Corregido.** |
| 7 | En la maqueta no se entendía que era un ejemplo hasta leer la nota al pie. | Media | **Ya resuelto en el diseño:** etiqueta ámbar "Ejemplo" y texto "No es un cliente real" justo debajo. |
| 8 | Me pregunté qué pasa con el dominio y el hosting al ver "La web y el dominio son tuyos". | Baja | **Resuelto:** hay pregunta específica en la sección de preguntas. |
| 9 | Al enviar el formulario vacío, el campo "Email o teléfono" no se marcaba en rojo (los desplegables sí). Las pruebas automáticas lo daban por bueno porque comprobaban el atributo, no el aspecto; lo vi al mirar la captura. | Media | **Corregido.** Todos los campos inválidos muestran borde rojo, icono y mensaje. |

Segunda ronda tras los cambios: repetí el recorrido completo y no encontré nada nuevo que impidiera entender la oferta o pedir presupuesto.

## Lo que sigue dudoso y no se puede arreglar sin datos reales (abierto)

| # | Qué me haría dudar | Prioridad | Qué hace falta |
| --- | --- | --- | --- |
| A | Sigo sin ver un restaurante entre los trabajos: uno es un club de fútbol y otro césped. Para quien lleva un bar es la duda principal. La maqueta del hero compensa, pero no sustituye un caso real. | **Alta** | Un caso de restaurante o cafetería, con permiso del cliente. |
| B | Ver `[PENDIENTE] Precio por definir` en el paquete de negocio local se lee como obra a medias. Quien llega desde Google no sabe qué es. | **Alta** | Precio "desde" del paquete B. |
| C | No hay teléfono ni WhatsApp. Para muchos dueños de negocio local es el canal que más usan; ahora solo hay formulario e Instagram. | **Alta** | Número de WhatsApp o teléfono, o la decisión de no ofrecerlo. |
| D | "Quién está detrás" es un hueco. Para un servicio personal, ver una cara pesa. | Media | Foto, nombre y tres líneas. |
| E | La forma de pago, el IVA y el importe del dominio aparecen como `[PENDIENTE]` dentro de la sección de precios: justo donde la promesa es "sin letra pequeña". | Media | Condiciones reales. |
| F | Las capturas de los dos proyectos son de 960 px de ancho; en pantallas muy nítidas se ven blandas. | Baja | Capturas nuevas a doble resolución. |
| G | Sin imagen para compartir en redes (no hay `og:image`): al enviar el enlace por WhatsApp sale solo el texto. | Baja | Una imagen propia. |

## Aburrimiento y ritmo

- La página es larga (unos 10.200 px en escritorio y 15.000 en móvil). Cada sección responde a una duda distinta y todas terminan en un botón de presupuesto, pero si el tráfico real muestra abandonos antes del formulario, lo primero que recortaría es "Cómo trabajamos" en móvil (colapsarlo a una línea por paso).
- El hero tiene movimiento con función (pestañas de la maqueta) y el resto aparece al hacer scroll. No hay nada que se mueva solo.

## Cosas que no pude comprobar

- Safari en iOS y Firefox: solo Chromium disponible. He evitado funciones recientes sin respaldo y añadido valores de reserva para las unidades de contenedor de la maqueta, pero no está probado.
- Lector de pantalla (VoiceOver, NVDA): las pruebas son de teclado y de Lighthouse (accesibilidad 100).
- Carga en una red real: Lighthouse se midió contra un servidor local, así que los tiempos reales dependerán de Netlify y de la conexión.
