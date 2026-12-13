---
name: explorar-diseno-web
description: Explora cómo se ve la web de un proyecto, empezando por la página principal, desde afinar su marca hasta reinventarla. Al empezar, el Director escoge qué tan lejos ir de la marca, qué conservar sin cambios y qué tanto arriesga el diseño. En rondas, varios agentes proponen cada uno una página distinta, y el Director escoge una, pide variantes de ella o las descarta todas, hasta quedarse con una. La elegida entra a las bases con incluir-idea, y su aplicación queda como idea aprobada, para convertirla en pasos con crear-paso. Solo la invoca el Director.
argument-hint: "[lo que se busca en el diseño, opcional]"
disable-model-invocation: true
---

> **Núcleo de Trabajo Agéntico:** Si todavía no cargaste el núcleo en esta sesión (o vienes de una compactación), lee primero `../trabajo-agentico/SKILL.md` respecto a la carpeta de este `SKILL.md`. Resuelve las rutas relativas a recursos del paquete (`../../Comunes/...`, `../../Programas/...`, `../../Plantillas/...`, `../...`, `./...`) respecto al archivo del paquete que las contiene (las rutas del proyecto como `Bases/`, `Archivos/` y `Temporal/` parten siempre de la raíz del proyecto), e invoca cada `Programas/*.mjs` por su ruta absoluta entre comillas desde la raíz del proyecto.

# Explorar el diseño web

Pedido: $ARGUMENTS

Exploras cómo se ve la web de un proyecto, empezando por la página principal. Qué tanto se aleja de su marca lo decide el Director al empezar, con el rango:

- **Afinar:** La misma marca, con sus colores, sus letras, sus formas y su voz. Solo cambia la composición de la página.
- **Explorar:** La marca se sigue reconociendo, pero se mueve con libertad lo que el Director no quiera conservar, como la paleta, las letras, las formas o las imágenes.
- **Reinventar:** Sin atarse al sitio actual ni a `Diseño.md`. Solo se conserva para qué existe el proyecto, según `Justificación.md`. Pueden cambiar hasta el tono y el carácter.

Qué tanto arriesga el diseño también lo decide el Director al empezar. Es aparte del rango, y es una orientación para los agentes, no una regla:

- **Clásico:** Lo probado y familiar, con estructura conocida y lectura inmediata. Gana por claridad y orden, sin experimentos que distraigan: el diseño acompaña el contenido sin robar protagonismo.
- **Expresivo:** Fácil de recorrer, pero con decisiones visuales propias y recursos gráficos que se sienten hechos a medida, lejos de la plantilla típica del sector.
- **Atrevido:** Rompe el molde de su industria y asume riesgo en composición, ritmo, interacción o concepto para quedarse en la memoria desde el primer segundo, buscando impacto aunque no sea del gusto de todos. Sobre todo, explora formas de interactuar distintas a las de un sitio web tradicional: cómo responde y cómo se va desarrollando. Se maneja como cualquier página: se desplaza hacia abajo para avanzar, en el orden que ella lleva, y se hace clic para ir a otra parte. Lo distinto es lo que pasa mientras tanto: la página no tiene que subir como una hoja, y puede avanzar de lado, acercarse, transformarse o cambiar de escena.

El riesgo está en el diseño, y no en qué tan nueva es la tecnología.

Si el proyecto todavía no tiene marca, primero va `explorar-marca`.

## 1. Antes de empezar

1. Comprueba las preferencias del Director como dice `../../Comunes/Comprobar Preferencias.md`. Aquí cuentan el modelo y el razonamiento del Líder, que son los de tu sesión, y los del Implementador, que usan los agentes de las opciones.
2. Lee `../../Comunes/Rondas de Diseño.md`, que vale para toda la exploración. Sugiérele al Director los MCP gratis, si se cumple lo que dice ahí, y hazlo ahora, porque un MCP nuevo solo aparece en una sesión nueva.
3. Pregúntale al Director el rango: afinar, explorar o reinventar. Si el pedido ya lo dice, confírmaselo. Si escoge explorar, pregúntale también qué quiere conservar sin cambios, con una lista para marcar: los colores, las letras, las formas y los íconos, las imágenes y la voz de los textos. Lo que no marque, se puede mover. La composición no está en la lista, porque en los tres rangos se explora. Si tu programa tiene una herramienta de preguntas con casillas, como la de Claude, úsala.
4. Pregúntale qué tanto quiere que arriesgue el diseño. Ofrécele, en este orden, **Clásico**, **Expresivo**, **Atrevido** y **Combinar varios niveles**. Si no tiene preferencia, va expresivo.
5. Pregúntale cuántas propuestas quiere explorar en la primera ronda. Ofrécele **3** (exploración rápida), **5** (variedad equilibrada, opción predeterminada), **10** (exploración amplia, con mayor consumo de IA) u **Otra cantidad** para que indique cuántas quiere. Una vez elegida la cantidad, si escogió **Combinar varios niveles**, pregúntale cómo quiere repartir las propuestas entre dos niveles o los tres.
6. Lee `Justificación.md` de las bases, con para qué existe el proyecto, y `Diseño.md`, con la marca y los lineamientos, los generales y los de la web, y para quién es el proyecto. Al afinar o al explorar, que parten de la marca, si la marca está en archivos fuera de las bases, pídele al Director que antes la incluya con `incluir-idea`, y si a `Diseño.md` le faltan partes por llenar, fuera de la «Dirección visual», que es la que propone esta habilidad, sigue `../../Comunes/Llenar las Plantillas.md`. Al reinventar no hace falta, porque las opciones no la siguen.
7. Averigua si el sitio ya existe y está publicado, por las bases y por el código del proyecto, y si no queda claro, pregúntaselo al Director. Si existe, pregúntale cómo usarlo, con una sola pregunta para toda la exploración: que algunas opciones partan de él, que solo sirva para compararlas o que no se use. Al reinventar, solo las dos últimas. Si lo usa, toma capturas de su página principal, en JPEG, en el escritorio. Inícialo con `npm run iniciar`, en la raíz o en el subproyecto de la web, o como diga el proyecto que se abre. Si no hay cómo, pídele al Director la dirección del sitio publicado o sus capturas, y si tampoco las hay, sigue sin esa comparación, si él está de acuerdo. Las capturas son el punto de comparación, y la página de comparación las muestra junto a las opciones.
8. Escribe el encargo en cinco a diez líneas: qué tiene que lograr la página principal, para quién, qué no funciona hoy, si el sitio ya existe, el rango, lo que se conserva y qué tanto arriesga el diseño. Muéstraselo al Director y espera su visto bueno.

## 2. Las rondas

Sigue `../../Comunes/Rondas de Diseño.md`. Cada opción es la página principal, y su `Dirección.md` dice su rango, qué tanto arriesga y lo que cambió de la marca. Empieza con una frase en palabras sencillas, sin términos de diseño, que diga qué ve o hace primero el usuario al llegar, como «ve de una vez el resultado» o «puede probar el servicio sin registrarse», para que las opciones se distingan en lo que vive el usuario y no solo en cómo se ven. Esa frase es la idea de la opción en la página de comparación.

La base de las opciones es lo de `Diseño.md` que cada una conserva, y no el sitio actual. Si el Director quiso que algunas opciones partan del sitio actual, reparte las direcciones: unas parten de él, y su agente lo ve, y otras parten solo de `Diseño.md`, y su agente no ve el sitio, ni sus capturas ni su código, para que no se le pegue. Si no, ningún agente lo ve. Salvo que el Director haya decidido no usarlo, aparece en la página de comparación, para él. Lo que cambia entre las opciones depende del rango:

- **Afinar:** La composición: qué elementos lleva la página y dónde van, la estructura de las secciones, qué se ve primero, el tamaño y la jerarquía de los títulos, los espacios, el ritmo entre bloques, la densidad, la navegación y el pie. Busca en las referencias ideas para eso, y no vuelvas a explorar el público, el tono ni el carácter, que ya dicen las bases.
- **Explorar:** La composición y lo que el Director no marcó para conservar. Cada opción toma una línea propia, y las referencias pueden venir de otras industrias, mientras la marca se siga reconociendo. Por eso cada agente recibe también lo que dice `Diseño.md` de cómo se reconoce la marca a la vista, aunque su opción no conserve nada más.
- **Reinventar:** Todo, salvo para qué existe el proyecto. Cada opción es una línea distinta de las demás y del sitio actual, que, si se usa, queda solo como punto de comparación, y las referencias pueden venir de cualquier lado. `Diseño.md` sirve para saber qué hay hoy, pero las opciones no tienen que seguirlo.

Lo que el Director escogió le dice a cada agente qué tanto puede arriesgar. Cómo lo interpreta lo decide cada uno, con su dirección. Si una opción usa una técnica que no tienen todos los navegadores, su `Dirección.md` dice dónde funciona y qué se ve donde no. Una opción atrevida que parte del sitio actual lo mira para saber qué hay, sin heredar su estructura ni sus secciones, y su referencia viene de otro medio, como un videojuego, una revista, una presentación o una película, para que la página se sienta como otra cosa, sin cambiar cómo se maneja.

Cuando el Director escoge una opción, puede pedir variantes de ella para la ronda siguiente, cada vez con su propio rango, lo que conserva y qué tanto arriesga, como reinventar en la primera ronda y afinar en las siguientes. Cada variante parte de la opción escogida: su agente recibe la página y la dirección de esa opción, el rango de la ronda y lo que se conserva de esa opción, en vez de lo de `Diseño.md`, para que no vuelva a la marca de antes. Si el Director mezcla opciones, recibe también las partes que él rescató de las otras.

## 3. El final

1. Con la opción elegida, propón con `incluir-idea` la «Dirección visual» de «La web», en `Diseño.md`: la composición elegida y las reglas que salen de ella, como la jerarquía de los títulos y los componentes.
2. Compara la opción con las bases vigentes, para recoger todo lo que cambió a lo largo de las rondas. Si cambió algo de la marca, como los colores, las letras, las formas o la voz, que pasa al explorar o al reinventar, propón esos cambios con `incluir-idea`, cada uno en su sección de `Diseño.md`. Dile al Director que un cambio de la marca les llega a todos los medios del proyecto, como una aplicación, y que lo que se saca de `Diseño.md`, como un manual de marca, también hay que actualizarlo.
3. No actualices todavía las tablas de `Diseño.md` que compara el Verificador (como colores, letras, espacios o ancho del contenido). Inclúyelas en la idea aprobada del punto siguiente para que esos valores entren a las tablas en el mismo paso que cambia el código, como explica «Valores que compara el Verificador» en `../../Comunes/Gestión de Bases.md`.
4. Propón también, como idea aprobada, aplicarla al sitio, que es un trabajo grande y se convierte en pasos con `/crear-paso` cuando le toque: primero el CSS global y el marco, después la página principal y luego las demás páginas, cada una con su versión para el teléfono, que sale de la de escritorio. El paso que cambie un valor comprobado actualiza también el código de cada medio cuyo Verificador compara esa fila y esa columna, en los tres rangos. Si la marca cambió, el rediseño de los demás medios va como otra idea aprobada.
5. Guarda la opción elegida y archiva las demás, como dice «Al terminar» de `../../Comunes/Rondas de Diseño.md`.
