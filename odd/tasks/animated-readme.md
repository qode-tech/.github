# README de qode animado, con null y viñetas

- Objetivo: Portada con partículas en movimiento y null que parpadea, null con viñetas presentando cada sección, y botones
- Rama: main
- Commits: al terminar cada tarea

## Plan

**Resultado:** el README de qode gana movimiento sin perder su estilo negro y crema. Uso la misma técnica que en tu perfil personal: SVG animados generados por un script, porque GitHub no permite CSS ni JavaScript en un README.

**1. Portada animada** (`profile/banner.svg`, reemplaza a `banner.png`)
- Misma composición: «qode», la frase y null de partículas a la derecha, con la misma silueta, cara, cola y estela de polvo.
- Las partículas flotan suavemente alrededor de su sitio, así que la forma nunca se deshace.
- Null parpadea cada pocos segundos: sus ojos se cierran y se abren.

**2. Null con viñetas**
- Es el mismo null de partículas, con fondo transparente. También flota y parpadea.
- Lleva un color para el tema claro de GitHub y otro para el oscuro.
- La viñeta es de estilo píxel, como el logo, y va dentro de la imagen. El contenido de al lado sigue siendo texto real del README.
- Los lados se alternan:

| Sección | Null | Viñeta | Al lado |
|---|---|---|---|
| Saludo | izquierda | «Hola, soy Null. ¡Bienvenido a qode!» | La introducción actual |
| Qué hacemos | derecha | «¿Qué hacemos?» | Huella, Impulso, Open Source y Contenido |
| Proyectos | izquierda | «Estos son nuestros proyectos» | qode.cli y MonitorQ, con sus botones |
| Idea | derecha | «¿Tienes una idea?» | «Cuéntanosla» y los botones de contacto |

**3. Botones**
- Con el estilo de tu perfil (un brillo que los recorre), en los colores de qode: **qode.cli**, **MonitorQ**, **Escríbenos**, **YouTube** e **Instagram**.
- Usan los enlaces que ya están en el README.

**4. Tecnologías**
- `tech_stack.svg` conserva sus iconos y su orden, y gana una entrada escalonada como la de tu perfil.

**Límites de GitHub**
- Los botones no reaccionan al pasar el cursor.
- En el celular, null y el texto quedan más apretados. Ajustaré los tamaños para que la viñeta se lea.
- Con «reducir movimiento» activado, todo se ve quieto y completo.

**Fuera:** una sección nueva de Contenido, un botón a la web de qode, los demás repositorios y el push, que no haré hasta que lo pidas.

**Archivos:** `profile/README.md`, `profile/banner.svg`, `profile/tech_stack.svg`, imágenes nuevas en `profile/assets/`, `scripts/` con el generador y `.gitignore`. Se elimina `profile/banner.png`, que queda en el historial de git.

**Comprobación:** capturas en Chromium a ancho de escritorio y de celular, en tema claro y oscuro, en varios momentos (reposo, ojos cerrados y movimiento reducido). Compararé la portada nueva con la actual, y revisaré peso, fluidez y enlaces. Cómo se ve en GitHub solo se confirma tras el push.

## Requisitos

- S1. "quiero mejorar el readme de qode, añadiendo animaciones, botones"
- S2. "que las particulas se muevan pero que sigan siendo o teniendo la misma forma que ya tienen osea la de null (el pet) pero que cada cierto tiempo este pet de particulas parpade"
- S3. "debajo que aparezca este pet con fondo transparente con una tipo viñeta saludando diciendo algo como: Hola soy Null y Bienvenido a qode y al lado tipo la intro"
- S4. "el mismo pet animado con otra viñeta pero al otro lado osea si el primero esta a la izquierda el otro a la derecha, que diga que hacemos? como prgeunta y al lado que aparezcan el contenido que hacemos"
- S5. "lo mismo para contenido y en la de tienes una idea tambien": la sección es Proyectos (su respuesta), no una nueva de Contenido
- S6. "publicalo"
- S7. "los null con viñetas que sean algo asi:" (captura de qode.cli: null en píxel sólido sobre una línea, y al lado una viñeta de borde fino, letra monoespaciada y una flecha hacia null)
- S8. "quitale la linea debajo a esos null y vuelvelo a publicar"

## Tareas

- [x] T1 — Portada animada con null que parpadea
  - Evidencia: Capturas de profile/banner.svg en Chromium a 2 s, 2,83 s y 5 s junto a banner.png: misma silueta, cara, cola y estela; las partículas cambian de sitio y a 2,83 s los ojos están cerrados. 129 KB frente a 735 KB
- [x] T2 — Null con viñetas en las cuatro secciones
  - Evidencia: README por la API de Markdown de GitHub en Chromium a 880 y 375 px, claro y oscuro: lados alternos y fondo transparente. Al desplazarse a cada sección se ve su viñeta entera y a null parpadeando
- [x] T3 — Botones de proyectos y contacto
  - Evidencia: Capturas del README a 880 y 375 px con los cinco botones; el generador recorre cada fila con el brillo. Enlaces comprobados con curl
- [x] T4 — Entrada animada de las tecnologías
  - Evidencia: Capturas de tech_stack.svg a 0,3 s (entrada escalonada), 2 s (completo) y 4,1 s (onda); los 20 trazos son idénticos a los de antes
- [x] T5 — Comprobación final en escritorio y celular
  - Evidencia: README por la API de Markdown de GitHub en Chromium a 880 y 375 px, claro y oscuro; SVG válidos, imágenes existentes, enlaces con 200, reconstruir no cambia nada; 30 fps igual que una página vacía; con --force-prefers-reduced-motion queda quieto; 181 KB comprimido en total
- [x] T6 — Publicar en GitHub y comprobarlo
  - Nota: publicado y visto; falta el verificador
  - Evidencia: git push de 38c00d9; el verificador comprobó en https://github.com/qode-tech que los SVG coinciden con los locales y se ven bien (VERDICT: verified)
- [x] T7 — Null y viñetas con el estilo de qode.cli
  - Evidencia: README por la API de Markdown de GitHub en Chromium a 880 px (oscuro) y 375 px (claro); null-hello a 2,45 s (ojos cerrados), 3,1 s (salto), 9 s (reposo) y con movimiento reducido: texto completo y quieto
- [x] T8 — Quitar la línea bajo null y publicar
  - Evidencia: git push de bb31d35; los 8 SVG de null servidos por GitHub coinciden con los locales; captura de https://github.com/qode-tech sin la línea; VERDICT: verified

## Riesgo

ninguno: solo imágenes y texto del README. Falta verlo en GitHub tras el push, y en Safari y Firefox.

## Registro

- 2026-12-30: Trabajo iniciado.
- 2026-12-30: Las imágenes se regeneran con: cd scripts && npm install && npm run build. tech_stack.svg se edita a mano, no lo genera el script. GitHub elimina <wbr>. La emulación de movimiento reducido de Playwright no llega a los SVG usados como imagen: usar --force-prefers-reduced-motion.
- 2026-12-30: Cerrado sin la aprobación de un verificador, por decisión del usuario, aunque su riesgo es alto.
- 2026-12-30: Los null con viñetas pasan de partículas a píxel sólido, como en qode.cli; las partículas quedan solo en la portada. La primera versión (775e66b) está publicada; esta aún no.
- 2026-12-30: Tras un push, GitHub sirve las imágenes anteriores desde su caché durante unos 5 minutos: comparar los SVG de github.com/.../raw/main con los locales antes de dar por buena una captura.
