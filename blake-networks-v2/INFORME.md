# INFORME

## Resumen

1. La web ya no muestra ningún cliente concreto: se quitaron los dos proyectos (capturas, nombres y enlaces). En su lugar, el dato que has dado: **"+100" clientes**, en grande en el hero y en una sección propia, "Clientes".
2. La identidad sigue siendo la de tu logo (blanco, aqua y azul petróleo) con el degradado en el hero, movimiento suave y respuesta al puntero.
3. La oferta Cyber Monday sigue activa: barra fija, etiqueta, tarjeta con 400 € tachado y 200 €, y todo controlado desde `CONFIG` en `js/main.js`.
4. Medido en local: contraste real sobre los degradados sin ningún texto bajo el mínimo, Lighthouse 100/100/100/100, 33 pruebas funcionales, 29 de la oferta y 13 de pulido en verde, y sin errores con la política de seguridad real.
5. Pendiente de ti: conectar el formulario, completar los datos fiscales de los textos legales y decidir qué hacer con los nombres de los clientes que siguen en el historial público del repositorio (ver "Problemas abiertos").

## Esta actualización: sin proyectos de clientes y "más de 100 clientes"

| Antes | Ahora |
| --- | --- |
| Hero con dos ventanas con capturas de proyectos | Hero con un "+100" enorme y "clientes ya tienen su web hecha por Blake Networks" |
| Sección "Trabajo" con dos proyectos y enlaces | Sección "Clientes": "Más de 100 clientes ya tienen su web", con el "+100" y el botón de presupuesto |
| Menú: Servicios, Trabajo, Precios, Preguntas | Servicios, Clientes, Precios, Preguntas |
| Segundo botón del hero: "Ver trabajos" | "Ver precios" |
| Descripción para buscadores sin cifra | "Más de 100 clientes" en la descripción y en Open Graph |
| Capturas en la web (176 KB de imágenes) | Ninguna: la única imagen es el favicon (0,8 KB) |

- **Dónde se ve el dato:** hero, sección Clientes, descripción para buscadores y Open Graph. Si cambia la cifra, hay que editarla en `index.html` (busca `100`).
- **Lo que dice y lo que no:** "Negocios de todo tipo han confiado en Blake Networks. Cada web se diseña a medida, sin plantillas, y tú te quedas con ella." No dice dónde están los clientes ni de qué sector, porque no me lo has dicho.
- **El dato lo aportas tú.** Me confirmas que es cierto y lo he puesto tal cual; yo no puedo comprobarlo. Si alguna vez hay que justificarlo ante un cliente o un organismo, conviene tener el listado a mano.
- **Contraste:** al poner el "+100" sobre el degradado, la medida real detectó que el número en aqua quedaba en 2,5:1 (el mínimo para texto grande es 3:1). Lo arreglé oscureciendo el degradado detrás del número y poniéndolo en blanco: ahora 3,5:1 o más. La zona clara donde va el titular no cambia.

## Oferta Cyber Monday

Activa y controlada desde `CONFIG` en `js/main.js`: `promoActive = true`, `precioOriginal = 400`, `precioOferta = 200`, `mantenimiento = 25` (sin descuento).

| Elemento | Qué hace |
| --- | --- |
| Barra superior | Fija, 48 px, fondo `#2563EB`, texto blanco en negrita de 16 px (14 px por debajo de 480 px para que quepa en 48 px), sin botón de cierre. "Escríbenos hoy por Instagram" enlaza a tu Instagram. |
| Etiqueta del hero | "Cyber Monday · 50 % de descuento", encima del titular. |
| Tarjeta en Precios | "Web para restaurante" con 400 € tachado, 200 € en grande y "Pago único · Oferta de hoy". Su botón "Pide presupuesto" es azul `#2563EB`, el más grande de la página. |
| Resto de precios | El precio de la tarjeta de Servicios, el de la tabla y el del subtítulo del hero siguen la oferta. |
| `promoActive = false` | Desaparecen barra, etiqueta, tachado y "Oferta de hoy"; se muestra "desde 400 €" y la cabecera sube. |

- **La oferta no caduca sola:** hay que poner `promoActive = false` y publicar cuando termine.
- **El 400 € tachado tiene que ser el precio que realmente se aplicaba antes.** En España la publicidad de rebajas exige que el precio anterior sea real; conviene confirmarlo y, si procede, indicar hasta cuándo dura.
- La descripción para buscadores y los datos estructurados siguen en "desde 400 €" a propósito, para no publicar como precio habitual el de una oferta temporal.

## Ruta y cómo previsualizar

- **Proyecto:** `/home/user/blake/blake-networks-v2/`
- **Último snapshot estable:** `/home/user/blake/blake-networks-v2/snapshots/08-sin-proyectos/` (con la oferta pero antes de quitar los proyectos: `07-cyber-monday`; sin oferta: `06-identidad-logo`). Las instantáneas antiguas ya no tienen las capturas de clientes, así que sus secciones de trabajo se ven sin imágenes.

```bash
cd blake-networks-v2
python3 -m http.server 8123
```

Abre http://127.0.0.1:8123/. Hay que usar un servidor; abrir el archivo directamente bloquea la fuente.

**Publicación (Netlify):** el `netlify.toml` de la raíz del repositorio publica la carpeta `blake-networks-v2`. El despliegue de producción de `websfgh.netlify.app` sale de la rama `claude/beautiful-bardeen-5rwwn5`: cada push a esa rama actualiza la web. `main` no tiene los últimos cambios. El proyecto de Netlify exige login de equipo para ver cualquier despliegue: quien no tenga sesión verá una pantalla de acceso hasta que se desactive en Netlify (Project configuration > Access control).

## Pruebas realizadas

- **Contraste real:** medí el fondo píxel a píxel detrás de cada texto, con el texto oculto. 208 textos en escritorio y 204 en móvil, ninguno bajo el mínimo (4,5:1 en texto normal, 3:1 en texto grande). Peor caso en texto grande: 3,71:1 en escritorio y 3,53:1 en móvil.
- **Lighthouse 13.6 (local):** móvil y escritorio, 100 en rendimiento, accesibilidad, buenas prácticas y SEO. CLS 0.
- **33 pruebas funcionales:** formulario (vacío, validación en tiempo real, modo de prueba, éxito, error 500, señuelo antispam), "+100" legible y grande, sección Clientes, navegación, ausencia de nombres de clientes y de imágenes de proyectos, menú móvil con foco atrapado, enlaces ancla, un solo H1, sin scroll suave y movimiento con el puntero.
- **29 pruebas de la oferta:** medidas exactas de la barra, color, texto, posición fija, etiqueta encima del H1, tachado, tamaños, botón más grande, el interruptor `promoActive = false`, precios leídos de `CONFIG`, y la oferta sin JavaScript.
- **13 pruebas de pulido:** sin desbordamiento horizontal de 360 a 1440 px, objetivos táctiles de 44 px, sin JavaScript todo se ve, con movimiento reducido no queda nada oculto.
- **Política de seguridad real:** serví la web con las cabeceras de `netlify.toml`: sin errores.
- **HTML válido** en las cuatro páginas.
- **Peso (sin comprimir / gzip):** HTML 33 KB / 7,5 KB, CSS 38 KB / 8,7 KB, JS 11 KB / 4,2 KB, fuente 29 KB, imágenes 0,8 KB.

## Contenido pendiente que necesita datos reales

| Dato | Efecto hoy |
| --- | --- |
| Datos fiscales del titular (nombre o razón social, NIF, domicilio) | **Faltan en el aviso legal y la política de privacidad.** Son obligatorios para ofrecer servicios en España. No los inventé. |
| Revisión de los textos legales por una persona experta | Son genéricos y llevan `noindex`. |
| Destino del formulario (Netlify Forms o Supabase) | Sigue en modo de prueba: **no recibirás solicitudes** hasta conectarlo. Guía en `README.md`. |
| Precio "desde" del paquete para negocio local | Dice "Presupuesto a medida". |
| Email de contacto | No se muestra. Se activa poniéndolo en `CONFIG`. |
| Teléfono o WhatsApp, si se quiere ofrecer | No existe en la web; solo formulario e Instagram. |
| Foto, nombre y presentación del equipo | La sección "Quién está detrás" se quitó. Se recupera cuando haya datos. |

**Supuestos míos que debes confirmar** (en `DECISIONES.md`): plazos orientativos, que el dominio es del cliente, una ronda de cambios incluida, hosting incluido solo con mantenimiento.

## Problemas abiertos, con prioridad

| Prioridad | Problema |
| --- | --- |
| Alta | **Los nombres y capturas de los dos clientes siguen visibles en el repositorio de GitHub, que es público:** en el historial de Git y en la web antigua de la raíz (`index.html` y sus imágenes en `assets/`). Quitarlos de la web publicada no basta. Lo más sencillo es hacer el repositorio privado (Settings > General > Danger Zone). Borrarlos también del historial exige reescribirlo, y no lo hago sin tu permiso. |
| Alta | **El formulario no está conectado:** hasta elegir destino, las solicitudes no llegan a ningún sitio. |
| Alta | **Faltan los datos fiscales en los textos legales** antes de captar clientes. |
| Alta | Netlify exige login de equipo: nadie sin sesión ve la web. Hay que desactivarlo para publicarla. |
| Media | Sin un listado a mano que respalde "más de 100 clientes", la cifra no se puede justificar si alguien la cuestiona. |
| Media | No he visto las animaciones en movimiento, solo en capturas. Comprobé por código que están aplicadas y que no rompen nada; mira el ritmo y la intensidad en el navegador. |
| Media | Sin probar en Safari de iOS ni en Firefox (el entorno solo trae Chromium). |
| Media | Sin prueba con lector de pantalla ni con personas reales. |
| Media | Producción se despliega desde mi rama de trabajo, no desde `main`; `main` no tiene los cambios recientes. |
| Baja | Falta una imagen propia para compartir en redes (`og:image`). |
| Baja | Lighthouse se midió contra un servidor local; los tiempos reales dependerán de Netlify. |
| Baja | No pude abrir `websfgh.netlify.app` ni el enlace de Instagram desde aquí. |

## Cambios hechos en el entorno de trabajo

Para visitar webs de referencia creé un entorno personal llamado `blake` asociado a este repositorio y ajusté su lista de dominios permitidos dos veces. Puedes revisarlo o borrarlo en la configuración de entornos de Claude Code. No se guardó ninguna credencial.

## Otros documentos

`REFERENCIAS.md` (investigación de referencias), `DIRECCION.md` (arte, contraste y movimiento), `CONTENIDO.md` (texto original), `DECISIONES.md` (la 30 a la 40 son del rediseño, la 41 a la 49 de la oferta y la 50 a la 54 de esta actualización), `CHANGELOG.md`, `REVISION.md` (de una versión anterior), `README.md`.
