# DIRECCIÓN DE ARTE

## Concepto en una frase

**Una web que se enseña ya hecha: papel crema, tinta azul marino y un punto de arcilla, cálida como la carta de un bar de barrio y precisa como un plano.**

Por qué: la competencia en Mallorca es fría (negro, azul oscuro, jerga de IA) o genérica. Un dueño de restaurante o de una tienda se reconoce antes en un papel cálido con tinta que en un degradado tecnológico. La calidad se demuestra con maquetas y trabajo real, no con adjetivos.

## Paleta (roles)

| Rol | Token | Valor |
| --- | --- | --- |
| Fondo | `--bg` | `#F6F1E7` |
| Superficie (tarjetas, campos) | `--surface` | `#FBF8F1` |
| Superficie hundida (bloques secundarios) | `--sunken` | `#EDE5D6` |
| Línea decorativa | `--line` | `#D9CFBC` |
| Borde de campos (interactivo) | `--field` | `#857D6C` |
| Texto principal / fondo oscuro | `--ink` | `#14203A` |
| Texto secundario | `--ink-2` | `#4B5568` |
| Acento principal (botones, detalles) | `--accent` | `#B0432A` (arcilla) |
| Acento principal, hover/pulsado | `--accent-strong` | `#983A24` |
| Acento secundario (enlaces, foco) | `--blue` | `#1D4E9E` |
| Acento sobre fondo oscuro | `--accent-on-dark` | `#F0A48C` |
| Éxito | `--ok` | `#1E6B4F` |
| Error | `--err` | `#B3261E` |
| Aviso / marcador [PENDIENTE] | `--pending-bg` / `--pending-ink` | `#F4E3B8` / `#6B3F00` |

Regla: nunca más de dos acentos a la vez en una pantalla (arcilla + azul de enlace). El azul no se usa como relleno de botones.

### Contraste WCAG (calculado con la fórmula del estándar)

| Par | Ratio | Mínimo | Resultado |
| --- | --- | --- | --- |
| Tinta sobre fondo | 14,38 | 4,5 | Cumple AAA |
| Tinta sobre superficie | 15,26 | 4,5 | Cumple AAA |
| Tinta sobre hundida | 12,93 | 4,5 | Cumple AAA |
| Texto secundario sobre fondo | 6,67 | 4,5 | Cumple AA |
| Texto secundario sobre superficie | 7,07 | 4,5 | Cumple AA |
| Texto secundario sobre hundida | 6,00 | 4,5 | Cumple AA |
| Arcilla sobre fondo (texto/enlace) | 5,07 | 4,5 | Cumple AA |
| Arcilla sobre superficie | 5,38 | 4,5 | Cumple AA |
| Arcilla sobre hundida | 4,56 | 4,5 | Cumple AA (justo) |
| Blanco sobre arcilla (botón) | 5,70 | 4,5 | Cumple AA |
| Blanco sobre arcilla fuerte (hover) | 7,08 | 4,5 | Cumple AA |
| Azul sobre fondo | 7,08 | 4,5 | Cumple AA |
| Crema sobre tinta | 14,38 | 4,5 | Cumple AAA |
| Crema al 72 % sobre tinta | 10,18 | 4,5 | Cumple AAA |
| Arcilla clara sobre tinta | 8,01 | 4,5 | Cumple AAA |
| Éxito sobre fondo | 5,70 | 4,5 | Cumple AA |
| Error sobre fondo | 5,81 | 4,5 | Cumple AA |
| Error sobre superficie | 6,16 | 4,5 | Cumple AA |
| Marcador pendiente (texto sobre fondo ámbar) | 7,07 | 4,5 | Cumple AA |
| Placeholder de campo sobre superficie (`#6B6657`) | 5,40 | 4,5 | Cumple AA |
| Borde de campo sobre superficie | 3,85 | 3 (no textual) | Cumple |
| Foco azul sobre fondo / superficie | 7,08 / 7,51 | 3 | Cumple |
| Foco arcilla clara sobre tinta | 8,01 | 3 | Cumple |

La arcilla sobre la superficie hundida (4,56) es el par más justo: solo se usa en texto de 17 px o más y en negrita ligera, nunca en pie pequeño.

## Tipografía

Dos familias, licencia OFL, **autohospedadas** (sin pedir nada a Google al cargar: más rápido y sin problema de privacidad):

- **Instrument Serif** (400 normal y cursiva): titulares, precios y palabras destacadas. Es condensada, de aspecto editorial y cálido.
- **Instrument Sans** (400, 500, 600): cuerpo, interfaz, botones, etiquetas.

Escala con **razón fija 1,25 (tercera mayor)** sobre una base de 17 px (1,0625 rem):

| Paso | px | rem | Uso |
| --- | --- | --- | --- |
| -1 | 13,6 | 0,85 | Etiquetas, notas |
| 0 | 17 | 1,0625 | Cuerpo |
| 1 | 21,25 | 1,33 | Texto destacado, entradillas |
| 2 | 26,6 | 1,66 | H3 |
| 3 | 33,2 | 2,075 | H3 grande, precios pequeños |
| 4 | 41,5 | 2,6 | H2 en móvil |
| 5 | 51,9 | 3,24 | H1 en móvil, H2 en escritorio |
| 6 | 64,8 | 4,05 | H2 amplio |
| 7 | 81 | 5,06 | H1 intermedio, precio grande |
| 8 | 101,3 | 6,33 | H1 en escritorio ancho |

Reglas: cuerpo 17 px con interlineado 1,6 y longitud de línea limitada a 65 caracteres (`max-width: 65ch`); titulares con interlineado 1,0 a 1,08 y tracking -0,01 a -0,02 em; `text-wrap: balance` en titulares y `pretty` en párrafos para evitar huérfanas. Mayúsculas pequeñas con tracking 0,08 em solo en etiquetas de sección.

## Espaciado, rejilla y contenedor

- Sistema de 4 px con pasos de 8: `--s-1` 4, `--s-2` 8, `--s-3` 12, `--s-4` 16, `--s-5` 24, `--s-6` 32, `--s-7` 48, `--s-8` 64, `--s-9` 96, `--s-10` 128.
- Ritmo vertical: secciones con 80 px arriba y abajo en móvil y 128 px en escritorio; dentro de una sección, títulos a 48 px del contenido (24 en móvil).
- Contenedor 1200 px, gutters 20 px en móvil, 32 px en tablet, 48 px en escritorio. Rejilla de 12 columnas con hueco de 24 px.

## Radios, bordes, sombras, movimiento

- Radios: tarjetas y marcos 16 px; campos 12 px; botones y etiquetas píldora 999 px; bloques de tabla y filas 0.
- Bordes: 1 px `--line` para separar; campos con 1 px `--field` (3,85:1).
- Sombras: solo dos. La del marco de la maqueta del hero y la de la cabecera al hacer scroll. Todo lo demás se separa con borde o con cambio de fondo.
- Movimiento (todo con función, todo desactivable con `prefers-reduced-motion`):
  - 120 ms: cambios de color y borde al pasar el ratón o enfocar.
  - 240 ms: cambio de pestaña de la maqueta, apertura de preguntas, estados del formulario.
  - 480 ms como máximo: entrada de bloques al hacer scroll (12 px y opacidad), solo si hay JavaScript, con un respaldo que lo muestra todo a los 1,5 s.
  - Easing único: `cubic-bezier(0.2, 0.7, 0.2, 1)`.
  - **Eliminado:** scroll suave automático, paralaje, marquesina, carruseles, capturas que se desplazan solas, contadores animados.

## Imagen

- Hero: maqueta construida en HTML y CSS de una web de ejemplo (restaurante, cafetería, servicios), con selector. Rotulada "Ejemplo maquetado por Blake Networks".
- Trabajo: dos capturas reales de proyectos (Femenino Santa Ponça y Universal Grass), convertidas a WebP. Dos huecos con marcador [PENDIENTE] bien diseñado.
- Quién está detrás: hueco con marcador [PENDIENTE].
- No hay fotos de stock, personas sonrientes, iconos de IA, esferas ni degradados. No hay iconos repetidos en tarjetas: la jerarquía se hace con tipografía y numeración.
