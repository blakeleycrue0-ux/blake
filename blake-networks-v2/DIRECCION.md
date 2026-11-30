# DIRECCIÓN DE ARTE

## Concepto en una frase

**Una web luminosa que pasa de la claridad del agua poco profunda al azul profundo del mar: blanco, aqua y azul petróleo, los colores del logo de Blake Networks, con un movimiento lento y con función.**

La identidad sale de los tres materiales que aportó el cliente:

- **El logo:** siete elipses en aqua (`#D0F1ED` y `#D6E4E0`). Está vectorizado a partir de la imagen con un ajuste del 99 % de coincidencia, así que se ve nítido a cualquier tamaño y cada elipse se puede animar por separado.
- **El degradado:** de casi blanco azulado arriba a la izquierda, pasando por turquesa (`#24889E`, `#04647B`), hasta azul casi negro (`#020711`) abajo a la derecha. Es el fondo del hero, del bloque de contacto y de las tarjetas oscuras.
- **La cifra de clientes** (más de 100), que da el protagonismo visual del hero y de la sección Clientes sin mostrar ningún cliente concreto.

## Paleta (roles)

| Rol | Token | Valor |
| --- | --- | --- |
| Fondo de página | `--bg` | `#F2F8F8` |
| Superficie (tarjetas, campos) | `--surface` | `#FFFFFF` |
| Fondo de bloques alternos | `--tint` | `#E3F4F1` |
| Línea decorativa | `--line` | `#C7DADC` |
| Borde de campos (interactivo) | `--field` | `#6B8590` |
| Texto principal | `--ink` | `#04202B` |
| Texto secundario | `--ink-2` | `#3C5560` |
| Acción principal, enlaces | `--blue` | `#04647B` |
| Acción: hover / pulsado | `--blue-strong` / `--blue-press` | `#035066` / `#02394A` |
| Detalle | `--teal` | `#24889E` |
| Logo y acento sobre fondo oscuro | `--aqua` | `#D0F1ED` |
| Resplandor decorativo | `--glow` | `#5CC6DD` (nunca para texto) |
| Fondos oscuros | `--navy` / `--night` | `#022431` / `#020711` |
| Éxito / Error | `--ok` / `--err` | `#0F6B4D` / `#B3261E` |

**Excepción: azul de oferta `#2563EB`** (`--promo`, hover `#1D4ED8`). Es un azul más vivo que no sale del logo y se reserva **solo** para la oferta Cyber Monday: barra superior, etiqueta del hero, recuadro de la tarjeta de oferta y su botón. Así la oferta destaca sobre el azul petróleo del resto. Blanco sobre `#2563EB`: 5,17:1 (AA). Cuando la oferta termina, ese color desaparece de la página.

Reglas: el azul petróleo es el color de acción; el aqua solo se usa como color de acento sobre fondo oscuro y como logo. No hay más de dos matices de acento a la vez.

### Contraste WCAG

Los pares de tokens se calcularon con la fórmula del estándar. Además, como el texto del hero y de las secciones oscuras va sobre degradados, **medí el contraste real contra los píxeles que hay detrás de cada texto** (captura con el texto oculto y peor caso de cada caja): 208 textos en escritorio y 204 en móvil, **ninguno por debajo del mínimo** (4,5:1 en texto normal y 3:1 en texto grande; peor caso en texto grande: 3,71:1 en escritorio y 3,53:1 en móvil, que corresponde al "+100" del hero). Esa medida detectó que el "+100" en aqua quedaba en 2,5:1 sobre el tramo medio del degradado; se arregló oscureciendo el degradado detrás del número y poniéndolo en blanco.

| Par | Ratio | Mínimo | Resultado |
| --- | --- | --- | --- |
| Tinta sobre fondo / sobre blanco | 15,69 / 16,85 | 4,5 | AAA |
| Texto secundario sobre fondo / blanco / tinte | 7,35 / 7,89 / 6,94 | 4,5 | AA |
| Azul sobre fondo / blanco | 6,28 / 6,74 | 4,5 | AA |
| Blanco sobre azul (botón) | 6,74 | 4,5 | AA |
| Blanco sobre azul fuerte (hover) | 8,96 | 4,5 | AA |
| Tinta sobre degradado del hero (zonas claras e intermedias) | 7,23 a 12,72 | 4,5 | AA |
| Blanco sobre azul marino | 16,16 | 4,5 | AAA |
| Aqua sobre azul marino / casi negro | 13,46 / 16,80 | 4,5 | AAA |
| Azul marino sobre aqua (botón sobre fondo oscuro) | 13,46 | 4,5 | AAA |
| Blanco sobre azul de oferta `#2563EB` | 5,17 | 4,5 | AA |
| Éxito sobre fondo | 6,05 | 4,5 | AA |
| Error sobre blanco | 6,54 | 4,5 | AA |
| Borde de campo sobre blanco | 3,90 | 3 (no textual) | Cumple |
| Placeholder de campo sobre blanco | 4,78 | 4,5 | AA |
| Foco blanco sobre azul marino | 16,16 | 3 | AAA |

## Tipografía

Una sola familia, **Manrope** (variable, pesos 200 a 800, licencia OFL), autohospedada (sin pedir nada a Google al cargar). Geométrica y moderna, con buen rendimiento en tamaños grandes.

Escala con **razón fija 1,25 (tercera mayor)** sobre una base de 17 px (1,0625 rem): 13,6 · 17 · 21,25 · 26,6 · 33,2 · 41,5 · 51,9 · 64,8 · 81 px.

Reglas:

- Titulares en 700 con interlineado 1,02 a 1,15 y tracking -0,035 a -0,045 em. Precios y números en 800.
- Un gesto tipográfico por titular: en el hero, la segunda frase va en peso 300 (ligero) sobre el 700 de la primera. Se distingue por peso y no por color, para no perder contraste sobre el degradado.
- Cuerpo en 17 px con interlineado 1,6, líneas de 65 caracteres como máximo, `text-wrap: balance` en titulares y `pretty` en párrafos.
- Mayúsculas pequeñas con tracking 0,1 em solo en etiquetas de sección.

## Espaciado, rejilla y contenedor

- Sistema de 4 px con pasos de 8 (`--s-1` a `--s-10`).
- Secciones de 80 px arriba y abajo en móvil y 128 px en escritorio.
- Contenedor de 1200 px, gutters de 20, 32 y 48 px. Rejilla de 12 columnas.

## Radios, bordes, sombras

- Tarjetas y ventanas 20 px; campos 12 px; botones y etiquetas píldora 999 px; filas de tabla 0.
- Bordes de 1 px `--line`. Sombras: una suave en tarjetas al pasar el ratón y otra grande bajo las ventanas del hero y el formulario.
- Degradados: solo los de la identidad (hero, tarjeta principal de servicios, banda "¿Quieres ser el próximo?", sección de contacto y menú móvil).

## Movimiento

El cliente pidió "más movimiento" y que la web se sintiera moderna, y antes había rechazado el desplazamiento automático. La regla es: **todo lo que se mueve responde a una acción del visitante o es ambiente muy lento; nada mueve la página ni el contenido por sí solo.** Todo se desactiva con `prefers-reduced-motion` y con JavaScript apagado la web se ve completa.

| Efecto | Qué hace | Duración |
| --- | --- | --- |
| Titular del hero | Cada palabra sube con una máscara, en cascada | 560 ms por palabra |
| Resto del hero | El texto y los botones aparecen en cascada | 520 ms |
| Ventanas del hero | Entran y luego flotan lentamente | 600 ms + ciclo de 7 a 8 s |
| Logo (7 elipses) | Cada elipse deriva en bucle suave, a ritmos distintos | 7 a 12 s |
| Luz del degradado | Dos resplandores se desplazan muy despacio | 18 y 22 s |
| Puntero (solo con ratón) | El logo y las ventanas se desplazan unos píxeles en direcciones opuestas | inmediato |
| Aparición al hacer scroll | 14 px y opacidad, con cascada de 90 ms entre piezas | 480 ms |
| Botones | Relleno que sube desde abajo y flecha que avanza | 480 ms |
| Tarjetas y proyectos | Se elevan 4 px; la captura de un proyecto se acerca un 3,5 % | 480 ms a 1,2 s |
| Enlaces del menú | Subrayado que crece | 240 ms |
| Preguntas | El signo más gira al abrir | 240 ms |

Easing único: `cubic-bezier(0.2, 0.7, 0.2, 1)`. **Eliminado:** scroll suave, paralaje con el scroll, marquesina, carruseles y capturas que se desplazaban solas.

## Imagen

- Logo vectorial propio (siete elipses), usado en cabecera, favicon, tarjetas y fondos.
- Dos capturas reales de proyectos, en WebP.
- Sin fotos de stock, sin personas sonrientes, sin iconos de IA.
- **Sin marcadores `[PENDIENTE]` ni webs de ejemplo:** se quitaron de la interfaz.
