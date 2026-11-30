# INFORME

## Resumen

1. La web antigua (una tarjeta con "desde 400 €") se sustituye por una página completa que explica qué ofreces, a quién y por cuánto, y lleva a pedir presupuesto desde cada sección.
2. El hero tiene un titular con promesa concreta y una maqueta interactiva, "Así quedaría tu web" (restaurante, cafetería, servicios), claramente rotulada como ejemplo.
3. Hay paquetes con jerarquía propia, un proceso de cinco pasos con plazos y tareas del cliente, dos trabajos reales, tabla de precios, ocho preguntas frecuentes y un formulario accesible con todos sus estados.
4. Se eliminó todo el movimiento que ocurría solo (scroll suave, paralaje, marquesina, carrusel, capturas que se desplazaban). Lo que se mueve tiene función y se desactiva con movimiento reducido.
5. Medido en local: Lighthouse 100/100/100/100 en móvil y escritorio, 24 pruebas funcionales correctas, HTML válido. Hay datos reales que faltan (ver más abajo) y se muestran como `[PENDIENTE]`.

## Ruta y cómo previsualizar

- **Proyecto:** `/home/user/blake/blake-networks-v2/`
- **Último snapshot estable:** `/home/user/blake/blake-networks-v2/snapshots/05-final/`

```bash
cd blake-networks-v2
python3 -m http.server 8123
```

Abre http://127.0.0.1:8123/. Hay que usar un servidor; abrir el archivo directamente bloquea las fuentes.

El código está en la rama `claude/beautiful-bardeen-5rwwn5` de `blakeleycrue0-ux/blake`. **No se ha desplegado nada.** Si Netlify está conectado a ese repositorio con despliegues de rama o de previsualización activos, el push podría generar una vista previa; la web de producción no cambia salvo que fusiones esa rama en la principal.

## Referencias usadas y patrón que tomó cada una

Detalle completo, con lo que pierde cada sitio y lo que no copio, en `REFERENCIAS.md`. Resumen:

| Referencia | Patrón que tomé (sin copiar) |
| --- | --- |
| Ostend Digital (Palma) | Mostrar trabajo en la primera pantalla; titular que promete un resultado; CTA que baja la fricción. |
| Teix Web Studio (Palma) | Titular grande con una palabra destacada; el proceso en una sección propia. |
| Awning & Pixel | Maqueta de ejemplo en el hero; precio visible; pasos con plazo; contraste serif grande y sans pequeña. |
| Lavender Creative & Co | Precio, plazo y propiedad como datos comparables; comprobar el estado sin imágenes. |
| Universal Grass (cliente) | Formulario mínimo visible; una sola acción por pantalla. |
| Femenino Santa Ponça (cliente) | Una palabra de contraste dentro del titular. |
| Marc Fosh | Precios escritos sin esconderlos; acción de reserva siempre visible. |
| noma | Una sola acción dominante por pantalla. |
| Pentagram | Selector que cambia el contenido con función (lo adapté a la maqueta, sin carrusel automático). |
| Locomotive, Framer | Escala extrema entre titular y texto; interlineado apretado. |
| StudioMeyer, ManyPixels, Redefineweb, OneNine, Webgel, Jayco | Lista de lo que evitar: jerga técnica, emojis y cifras sin respaldo, degradados por defecto, titulares intercambiables. |

**Límites de esta investigación:** visité 19 sitios con navegador, no los 30 o más que pedía el encargo. El entorno solo permite navegar a una lista corta de dominios y hubo que ampliarla en dos rondas. Awwwards, Siteinspire, Godly, Lapa Ninja, Land-book y DesignRush bloquearon el acceso automático: de ellos solo vi los listados de búsqueda, no las galerías. Tampoco pude abrir RCD Mallorca, Blue Bottle, Ottolenghi, Basic Agency ni la web actual `websfgh.netlify.app` (protegida, error 401). Para ampliar la lista habría que abrir más dominios en el entorno o que alguien me pase capturas.

## Decisiones de diseño principales (completas en `DECISIONES.md` y `DIRECCION.md`)

| Decisión | Motivo |
| --- | --- |
| Concepto cálido: crema, tinta azul marino y un punto de arcilla. | La competencia local es fría (negro, azul oscuro) o genérica; el encargo pedía "cálido, no corporativo frío". |
| Instrument Serif para titulares y Instrument Sans para texto, autohospedadas. | Identidad sin fotografía; velocidad y ninguna petición a Google al cargar (más seguro en privacidad). |
| Hero con maqueta interactiva rotulada como ejemplo. | Mostrar calidad antes de explicarla, sin inventar clientes. |
| Tres paquetes con jerarquía distinta (principal oscuro, secundario claro, mantenimiento en franja). | El encargo prohibía tarjetas idénticas repetidas. |
| Cero movimiento automático. | Se eliminó lo que "desplazaba solo"; lo que queda responde a una acción del visitante. |
| Formulario en modo de prueba con endpoint configurable. | No enviar nada a ningún servicio real; nunca mostrar un éxito falso. |
| Textos legales provisionales con `noindex`. | No publicar un texto legal sin revisar. |
| CSP estricta y cabeceras de seguridad en `netlify.toml`. | Seguridad sin coste; obliga a mantener el JS y el CSS sin código en línea. |

## Pruebas realizadas

- **Lighthouse 13.6 (local):** móvil y escritorio 100 en rendimiento, accesibilidad, buenas prácticas y SEO; LCP 1,2 s móvil y 0,3 s escritorio (simulado), CLS 0,001. Las páginas legales dan 63 en SEO por el `noindex` intencionado.
- **24 pruebas funcionales (Playwright):** formulario vacío, validación en tiempo real, modo de prueba, éxito, error 500, señuelo antispam, pestañas con teclado, menú móvil con foco atrapado y Escape, enlaces ancla, un solo H1 y encabezados sin saltos, ausencia de `scroll-behavior: smooth`.
- **Pulido:** sin desbordamiento horizontal a 360, 390, 768, 1024 y 1440 px; objetivos táctiles de 44 px; sin JavaScript todo el contenido es visible; con movimiento reducido no hay nada oculto; imágenes con `alt`, ancho y alto.
- **HTML válido** (html-validate) y sin emojis, sin texto de relleno, enlaces externos con `rel="noopener"`.
- **Peso:** HTML 37 KB, CSS 35 KB, JS 9 KB (sin comprimir; 8, 3 y 8 KB con gzip), fuentes 95 KB, imágenes 175 KB.

## Contenido pendiente que necesita datos reales

| Dato | Dónde aparece |
| --- | --- |
| Precio "desde" de la web para negocio local | Servicios y tabla de precios |
| Importe anual del dominio | Precios |
| Forma de pago (por ejemplo, adelanto y resto al publicar) | Precios |
| Si los precios llevan IVA | Precios |
| Política de devolución si no gusta el diseño | Preguntas |
| Foto, nombre y presentación de quien está detrás | Quién está detrás |
| Un caso real de restaurante o cafetería, y un segundo caso (dos huecos) | Trabajo |
| Email de contacto (se pone en `CONFIG` de `js/main.js`) | Contacto y pie |
| Teléfono o WhatsApp, si se quiere ofrecer | Hoy no existe en la web |
| Textos legales completos y revisados (titular, NIF, domicilio, plazos de conservación, destinatarios) | `aviso-legal.html`, `privacidad.html` |
| Destino del formulario (Netlify Forms o Supabase) | `CONFIG` en `js/main.js`; guía en `README.md` |
| Permiso de Femenino Santa Ponça y Universal Grass para mostrar sus capturas | Trabajo |

**Supuestos míos que debes confirmar** (marcados en `DECISIONES.md` y `CONTENIDO.md`): los plazos orientativos, que el dominio es del cliente, una ronda de cambios incluida, hosting incluido solo con mantenimiento, y que "el efecto de desplazamiento automático" que no te convencía era el scroll suave y los movimientos de captura que quité.

## Problemas abiertos, con prioridad

| Prioridad | Problema |
| --- | --- |
| Alta | No hay un caso de restaurante entre los trabajos, y es el público principal. La maqueta compensa pero no lo sustituye. |
| Alta | El precio pendiente del paquete B se ve como obra a medias a quien llega desde Google. |
| Alta | No hay teléfono ni WhatsApp: hoy solo formulario e Instagram. |
| Media | Sin probar en Safari de iOS ni en Firefox (el entorno solo trae Chromium). Evité funciones recientes sin respaldo y añadí valores de reserva, pero no está comprobado. |
| Media | Sin prueba con lector de pantalla ni con personas reales. La revisión con mirada nueva la hice yo con capturas y pruebas automáticas. |
| Media | Investigación de referencias incompleta (19 de 30+) por límite de red. |
| Media | El formulario no está conectado: hasta elegir destino no recibirás solicitudes. |
| Baja | Las capturas de los dos proyectos son de 960 px y se ven blandas en pantallas muy nítidas. |
| Baja | Falta imagen propia para compartir en redes (`og:image`). |
| Baja | No pude comprobar desde aquí el enlace de Instagram (el entorno lo bloquea); los de ffsp.info y universalgrass.eu respondieron correctamente. |
| Baja | Lighthouse se midió contra un servidor local: los tiempos reales dependerán de Netlify y de la conexión. |

## Cambios hechos en el entorno de trabajo (por si quieres revisarlos)

Para poder visitar webs de referencia creé un entorno personal llamado `blake`, asociado a este repositorio, y ajusté su lista de dominios permitidos dos veces (con aprobación en cada una). Ahora permite 18 dominios de referencia. Puedes revisarlo o borrarlo en la configuración de entornos de Claude Code. No se guardó ninguna credencial.

## Otros documentos

`REFERENCIAS.md` (investigación), `DIRECCION.md` (arte y contraste), `CONTENIDO.md` (texto completo), `DECISIONES.md`, `CHANGELOG.md`, `REVISION.md` (revisión con mirada nueva), `README.md` (editar, formulario, cabeceras).
