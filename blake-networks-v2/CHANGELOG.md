# CHANGELOG

## Publicación (tras fusionar la PR 1)
- `netlify.toml` movido a la raíz del repositorio con `publish = "blake-networks-v2"`, para que Netlify publique la v2 en vez de la web anterior sin tocar los ajustes del panel.
- Redirecciones que devuelven 404 para `/snapshots/*` y `/*.md` (documentación interna).
- Añadida `404.html`.

Registro de cambios de Blake Networks v2. Cada hito tiene copia en `snapshots/`.

## Hito 5 · Pulido y revisión (`snapshots/05-final/`)
- Áreas táctiles de 44 px mínimo en logo, pestañas de la maqueta y enlaces del pie.
- El móvil de la maqueta rellena todo su alto.
- Plazo y forma de pago del paquete principal no se parten a mitad de frase.
- Los huecos `[PENDIENTE]` de trabajos ocupan menos alto en móvil.
- Respaldos de `font-size` para navegadores sin unidades de contenedor.
- Botón del formulario en color de marca (había heredado el de la sección oscura).
- Campos de texto inválidos del formulario ahora se marcan en rojo (perdían por especificidad de CSS).
- Medidas finales: Lighthouse 100/100/100/100 (móvil y escritorio), 24 pruebas funcionales correctas.

## Hito 4 · Formulario, pie y SEO (`snapshots/04-formulario-pie/`)
- Sección de presupuesto con formulario accesible: validación en tiempo real, estados de envío, error, éxito y modo de prueba, campo señuelo antispam.
- Pie con contacto y enlaces legales marcados como provisionales.
- `aviso-legal.html` y `privacidad.html` provisionales, con `noindex`.
- JSON-LD `LocalBusiness` y tres `Service`.
- `netlify.toml` (CSP, cabeceras y caché), `robots.txt`, `sitemap.xml`.

## Hito 3 · Trabajo, precios, preguntas y equipo (`snapshots/03-trabajo-precios/`)
- Trabajo: dos proyectos reales con captura y dos huecos `[PENDIENTE]`.
- Precios: tabla comparativa accesible que se apila en móvil, y recuadros "Se paga aparte" y "Antes de pagar".
- Ocho preguntas frecuentes con `<details>`.
- "Quién está detrás" con huecos `[PENDIENTE]`.

## Hito 2 · Servicios y proceso (`snapshots/02-servicios/`)
- Tres paquetes con jerarquía propia (principal oscuro, secundario claro, mantenimiento en franja).
- "Cómo trabajamos": cinco pasos con duración y qué hace el cliente en cada uno.
- Aparición de bloques al hacer scroll con respaldo.

## Hito 1 · Base y hero (`snapshots/01-hero/`)
- Tokens (paleta con contraste verificado, escala 1,25, espaciado de 8 px).
- Fuentes autohospedadas.
- Cabecera fija con menú móvil de foco atrapado.
- Hero con titular grande, tres datos y maqueta "Así quedaría tu web" con pestañas accesibles.

## Fase 1 y 2 · Investigación y dirección
- `REFERENCIAS.md`, `DIRECCION.md`, `CONTENIDO.md`, `DECISIONES.md`.

## Eliminado respecto a la web anterior
- La tarjeta "Web sencilla de restaurante, desde 400 €, pago único" tal y como estaba (el precio se conserva dentro de la nueva presentación de paquetes).
- Scroll suave, paralaje, marquesina, carrusel y capturas que se desplazaban solas.
- Todo el texto anterior.
