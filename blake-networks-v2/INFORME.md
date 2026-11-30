# INFORME

## Resumen

1. La web usa ahora la identidad de tu logo: blanco, aqua y azul petróleo, con el degradado de tu imagen en el hero, el contacto y las tarjetas oscuras. El logo está vectorizado (siete elipses) y flota en el fondo.
2. Más movimiento, sin mover la página sola: el titular entra palabra a palabra, el logo y las ventanas flotan despacio y siguen al puntero, y todo responde al scroll y al ratón. Se apaga con "movimiento reducido".
3. Sin placeholders: ni marcadores `[PENDIENTE]` ni webs de ejemplo. El hero muestra tus dos proyectos reales (Universal Grass y Femenino Santa Ponça). Tampoco hay pagos ni Stripe.
4. Medido en local: contraste real sobre el degradado sin ningún texto por debajo del mínimo, Lighthouse 100/100/100/100, 28 pruebas funcionales correctas y sin errores con la política de seguridad real.
5. Faltan datos reales que no he querido inventar (precio del paquete para negocio local, email, datos fiscales de los textos legales, un caso de restaurante). Están al final.

## Ruta y cómo previsualizar

- **Proyecto:** `/home/user/blake/blake-networks-v2/`
- **Último snapshot estable:** `/home/user/blake/blake-networks-v2/snapshots/06-identidad-logo/` (la versión anterior, crema y arcilla, está en `snapshots/05-final/`)

```bash
cd blake-networks-v2
python3 -m http.server 8123
```

Abre http://127.0.0.1:8123/. Hay que usar un servidor; abrir el archivo directamente bloquea la fuente.

**Publicación (Netlify):** el `netlify.toml` de la raíz del repositorio publica la carpeta `blake-networks-v2`. El despliegue de producción de `websfgh.netlify.app` sale de la rama `claude/beautiful-bardeen-5rwwn5`, así que cada push a esa rama actualiza la web. La rama `main` no tiene los últimos cambios. El proyecto de Netlify exige login de equipo para ver cualquier despliegue: quien no tenga sesión verá una pantalla de acceso hasta que se desactive en Netlify (Project configuration > Access control).

## Qué cambió respecto a la versión anterior

| Antes | Ahora |
| --- | --- |
| Crema, tinta y arcilla | Blanco, aqua y azul petróleo del logo; degradado claro a oscuro del hero |
| Dos tipografías (Instrument Serif e Instrument Sans) | Una, Manrope, más moderna y ligera |
| Maqueta con webs de ejemplo y pestañas | Las dos capturas reales de tus proyectos en ventanas que flotan |
| Marcadores `[PENDIENTE]` visibles | Ninguno en la interfaz |
| Huecos de casos y de "Quién está detrás" | Banda "¿Quieres ser el próximo?"; la sección del equipo se quita hasta que haya datos |
| Forma de pago, IVA, dominio e importes en blanco | No se afirman: quitados |
| Precio del paquete para negocio local en blanco | "Presupuesto a medida" |
| Movimiento escaso | Titular en cascada, logo y ventanas que flotan y siguen al puntero, botones con relleno animado, tarjetas que se elevan, aparición escalonada al hacer scroll |

## Referencias y diseño

La investigación (19 sitios visitados con navegador, patrones, qué evitar) sigue en `REFERENCIAS.md` y no cambia. En el rediseño, las entradas de diseño las puso el cliente: su logo, su degradado azul y sus dos proyectos reales. Detalle de colores, contraste, tipografía y movimiento en `DIRECCION.md`; decisiones en `DECISIONES.md` (la 30 a la 40 son de esta revisión).

## Pruebas realizadas

- **Contraste real:** como el texto va sobre degradados, medí el fondo píxel a píxel detrás de cada texto (con el texto oculto). 201 textos en escritorio y 197 en móvil, ninguno por debajo de 4,5:1 (3:1 en texto grande). Peor caso: 5,51:1 en escritorio y 4,92:1 en móvil.
- **Lighthouse 13.6 (local):** móvil y escritorio, 100 en rendimiento, accesibilidad, buenas prácticas y SEO. CLS 0, LCP 1,1 s móvil y 0,3 s escritorio (simulados).
- **28 pruebas funcionales (Playwright):** formulario vacío, validación en tiempo real, modo de prueba, éxito, error 500, señuelo antispam, ausencia de marcadores en el texto, titular en palabras, movimiento del puntero, logo con 7 elipses, enlaces ancla, un solo H1, menú móvil con foco atrapado y Escape, y ausencia de scroll suave.
- **Política de seguridad real:** serví la web con las mismas cabeceras de `netlify.toml` y comprobé que fuente, animaciones, logo y JS funcionan sin errores de CSP.
- **Pulido:** sin desbordamiento horizontal a 360, 390, 768, 1024 y 1440 px; objetivos táctiles de 44 px; sin JavaScript todo el contenido es visible; con movimiento reducido no queda nada oculto; imágenes con `alt`, ancho y alto; HTML válido.
- **Errores que encontré y corregí en esta revisión:** el precio "desde 400 €" se recortaba en móvil, el último dato del hero rozaba el límite de contraste, y el titular ocupaba cinco líneas.
- **Peso (sin comprimir / gzip):** HTML 33 KB / 7,5 KB, CSS 34 KB / 8,2 KB, JS 10 KB / 3,7 KB, fuente 29 KB, imágenes 176 KB.

## Contenido pendiente que necesita datos reales

| Dato | Efecto hoy |
| --- | --- |
| Precio "desde" del paquete para negocio local | Dice "Presupuesto a medida". Es correcto, pero un precio atrae más. |
| Email de contacto | No se muestra. Se activa poniéndolo en `CONFIG` de `js/main.js`. |
| Datos fiscales del titular (nombre o razón social, NIF, domicilio) | **Faltan en el aviso legal y la política de privacidad.** Son obligatorios para ofrecer servicios en España. No los inventé. |
| Revisión de los textos legales por una persona experta | Son genéricos y llevan `noindex`. |
| Un caso de restaurante o cafetería | Hoy los trabajos son un club de fútbol y césped artificial. |
| Foto, nombre y presentación del equipo | La sección "Quién está detrás" se quitó. Se recupera cuando haya datos. |
| Teléfono o WhatsApp, si se quiere ofrecer | No existe en la web; solo formulario e Instagram. |
| Destino del formulario (Netlify Forms o Supabase) | Sigue en modo de prueba: **no recibirás solicitudes** hasta conectarlo. Guía en `README.md`. |
| Permiso de Femenino Santa Ponça y Universal Grass para mostrar sus capturas | Las capturas están en el hero y en Trabajo. La de Universal Grass incluye el teléfono de WhatsApp que ya publican. |

**Supuestos míos que debes confirmar** (en `DECISIONES.md`): plazos orientativos, que el dominio es del cliente, una ronda de cambios incluida, hosting incluido solo con mantenimiento.

## Problemas abiertos, con prioridad

| Prioridad | Problema |
| --- | --- |
| Alta | **El formulario no está conectado:** hasta elegir destino, las solicitudes no llegan a ningún sitio. |
| Alta | **Faltan los datos fiscales en los textos legales** antes de captar clientes. |
| Alta | Netlify exige login de equipo: nadie sin sesión ve la web. Hay que desactivarlo para publicarla. |
| Media | No he visto las animaciones en movimiento, solo en capturas. Comprobé por código que están aplicadas (nombres de animación, variables y eventos) y que no rompen nada, pero te pido que las mires en el navegador y me digas si el ritmo y la intensidad te convencen. |
| Media | Sin probar en Safari de iOS ni en Firefox (el entorno solo trae Chromium). |
| Media | Sin prueba con lector de pantalla ni con personas reales. |
| Media | No hay un caso de restaurante entre los trabajos, y es el público principal. |
| Media | Producción se despliega desde mi rama de trabajo, no desde `main`; `main` no tiene este cambio ni el anterior. |
| Baja | Las capturas de proyectos son de 960 px: se ven blandas en pantallas muy nítidas. |
| Baja | Falta una imagen propia para compartir en redes (`og:image`). |
| Baja | Lighthouse se midió contra un servidor local; los tiempos reales dependerán de Netlify. |
| Baja | No pude abrir `websfgh.netlify.app` ni el enlace de Instagram desde aquí. |

## Cambios hechos en el entorno de trabajo

Para visitar webs de referencia creé un entorno personal llamado `blake` asociado a este repositorio y ajusté su lista de dominios permitidos dos veces. Puedes revisarlo o borrarlo en la configuración de entornos de Claude Code. No se guardó ninguna credencial.

## Otros documentos

`REFERENCIAS.md`, `DIRECCION.md`, `CONTENIDO.md`, `DECISIONES.md`, `CHANGELOG.md`, `REVISION.md` (de la versión anterior), `README.md`.
