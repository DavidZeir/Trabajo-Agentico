---
name: explorar-marca
description: Explora la marca de un proyecto que todavía no la tiene, o que la quiere cambiar. Varios agentes proponen primero muchas marcas en bocetos rápidos, a partir de referencias de galerías de diseño escogidas según el público, el Director dice las que más le gustan y esas se hacen completas, en rondas, cada una con su paleta, sus letras, su voz y su tono, sus formas y una muestra aplicada, hasta que el Director escoge una. La elegida entra a las bases con incluir-idea. No hace el logo. Solo la invoca el Director.
argument-hint: "[lo que se busca en la marca, opcional]"
disable-model-invocation: true
---

> **Núcleo de Trabajo Agéntico:** Si todavía no cargaste el núcleo en esta sesión (o vienes de una compactación), lee primero `../trabajo-agentico/SKILL.md` respecto a la carpeta de este `SKILL.md`. Resuelve las rutas relativas a recursos del paquete (`../../Comunes/...`, `../../Programas/...`, `../../Plantillas/...`, `../...`, `./...`) respecto al archivo del paquete que las contiene (las rutas del proyecto como `Bases/`, `Archivos/` y `Temporal/` parten siempre de la raíz del proyecto), e invoca cada `Programas/*.mjs` por su ruta absoluta entre comillas desde la raíz del proyecto.

# Explorar la marca

Pedido: $ARGUMENTS

Exploras la marca de un proyecto: cómo se ve y cómo habla. Partes solo de lo que el proyecto va a hacer, sin un diseño previo. Si el proyecto ya tiene marca y lo que se busca es aplicarla a su web, la habilidad es `explorar-diseno-web`.

## 1. Antes de empezar

1. Comprueba las preferencias del Director como dice `../../Comunes/Comprobar Preferencias.md`. Aquí cuentan el modelo y el razonamiento del Líder, que son los de tu sesión, y los del Implementador, que usan los agentes de los bocetos y de las opciones.
2. Lee `../../Comunes/Rondas de Diseño.md`, que vale para toda la exploración, también para la ronda de bocetos. Sugiérele al Director los MCP gratis, si se cumple lo que dice ahí, y hazlo ahora, porque un MCP nuevo solo aparece en una sesión nueva.
3. Lee en las bases para qué existe el proyecto, para quién es y con qué carácter. Si no lo dicen, pregúntaselo al Director antes de seguir, porque sin el público no hay cómo escoger las referencias.
4. Pregúntale al Director cuántos colores principales quiere para la marca, con estas opciones: uno solo, con sus acentos, dos, o «no sé, muéstrame las dos». Explícale la diferencia en palabras sencillas, con marcas que conozca: en una marca de un color, ese color solo ya dice su nombre, y en una de dos, es la pareja la que se reconoce, y el segundo color puede tener un oficio fijo. Dile también que casi ninguna marca pasa de dos.
5. Escribe el encargo en cinco a diez líneas: qué tiene que transmitir la marca, a quién, qué debe evitar y cuántos colores principales lleva, si el Director lo decidió. Muéstraselo al Director y afínalo con él hasta que le dé su visto bueno.
6. Guarda el encargo aprobado en «La esencia» de `Diseño.md`, como el núcleo de la marca, y registra la decisión, como dice `../../Comunes/Gestión de Decisiones.md`. Va en las bases antes de la ronda de bocetos, y no solo en la conversación, porque es una decisión del Director, y de él parten las rondas y, después, `explorar-logo` y `explorar-diseno-web`. Si «La esencia» ya tiene un núcleo, el encargo parte de él.

## 2. La ronda de bocetos

Una marca completa es larga de hacer, y casi todas se descartan a primera vista. Por eso, antes de hacerlas completas, se buscan muchas en bocetos rápidos.

1. Busca las referencias ahora, antes de los bocetos, como dice «Las referencias» de `Rondas de Diseño.md`, pero el doble de los agentes, y no una por opción. Que sean variadas entre sí. Escógelas según el público y el carácter del proyecto, que dicen sus bases, y no según lo que se ve bien en general: un proyecto para desarrolladores, uno de ferretería y uno político polémico hablan lenguajes visuales distintos.
2. Lanza 5 agentes al mismo tiempo, salvo que el Director pida otro número, con el modelo y el razonamiento de `Implementador` en las preferencias. Cada agente recibe también la ruta absoluta resuelta de `../trabajo-agentico/SKILL.md` para cargar el núcleo. Cada uno recibe el encargo y tres de las referencias, sin una dirección asignada. Repártelas parejo: una referencia puede tocarle a varios agentes, pero ninguno recibe la misma combinación que otro. Ninguno ve lo de los demás.
3. Cada agente entrega una hoja en HTML, en `Temporal/diseno-marca/bocetos/agente-N/`, con 5 bocetos de marcas distintas entre sí. Uno parte de una idea propia, otro, de una sola referencia que el agente elija, otro, de una mezcla creativa de varias, y los otros dos, de lo que el agente prefiera. Cada uno dice de dónde parte. Cada boceto es una tarjeta: el nombre escrito con sus letras, sus colores principales con el oficio de cada uno, sus fuentes, la destacada y la normal, con su nombre, un título, un botón y una línea que dice su idea. Las fuentes cumplen lo de «Las letras nuevas» de `Rondas de Diseño.md`. Aquí cuenta el carácter a primera vista, y no el acabado. Toma una captura de su hoja y la mira, solo para comprobar que cada boceto se lee.
4. Si el Director escogió cuántos colores principales lleva la marca, todos los bocetos lo respetan. Si respondió que no sabe, cada hoja trae a propósito bocetos de las dos clases y dice de cuál es cada uno, para que lo decida viéndolos.
5. Arma una página con todas las hojas, `Temporal/diseno-marca/bocetos/index.html`, con los bocetos numerados, y dale al Director el enlace.
6. Espera al Director, que dice los bocetos que más le gustan. Si no le gusta ninguno, la ronda de bocetos se repite con sus comentarios, buscando referencias nuevas si es necesario.

## 3. Las rondas

Cada boceto que el Director escogió es una opción de la primera ronda. Su agente recibe la tarjeta, la idea del boceto como dirección y las referencias de las que partió, si tuvo: no busques otras. El agente conserva lo que el Director vio en la tarjeta: los colores con su oficio, las fuentes y el carácter. Lo demás lo completa. Si tiene que cambiar algo de la tarjeta, como un color que no se lee, lo cambia y lo dice. Desde ahí, sigue `../../Comunes/Rondas de Diseño.md`.

Cada opción es una marca, en una sola página, con:

- **El nombre:** Escrito con las letras de la marca, sin un logo dibujado, que es trabajo de `explorar-logo`.
- **Los colores:** Cada color con su nombre y su uso, como el fondo, el texto, el acento o los avisos.
- **Las letras:** Sus tres fuentes, la destacada, la normal y la monoespaciada, con su interlineado y su escala de tamaños.
- **La voz y el tono:** Cómo habla la marca: si trata de tú o de usted, si es seria o cercana, técnica o sencilla, con frases de ejemplo para un título, un botón, un mensaje de error y un correo corto.
- **Las formas y los íconos:** Las esquinas, los bordes, las sombras y el estilo de los íconos.
- **El estilo:** El que mejor le sirva al proyecto, según el boceto, sus referencias y el público y el carácter del proyecto. Los de `Diseño.md` son solo ejemplos, y puede ser otro. Con un botón, un campo y un enlace hechos en ese estilo, también con el foco y desactivados.
- **Una muestra aplicada:** Un encabezado, un botón y una tarjeta, con contenido real del proyecto.

## 4. El final

1. **Los colores de los competidores:** Cuando el Director escoja la opción ganadora, busca tú a los competidores más importantes del proyecto y mira los colores de sus marcas. Parte de lo que dicen las bases sobre su sector, su público y su mercado y de lo que ya sabes, y busca en la web si hace falta. No le preguntes al Director quiénes son, porque quien empieza algo nuevo puede no saberlo todavía. Va aquí, al final, y no antes de las rondas, para no restringir la exploración desde el comienzo. Cuéntale a quiénes miraste, por si conoce alguno que falte. Si los colores de la elegida se confunden con los de alguno, díselo y propón un ajuste del tono, que casi siempre basta para distinguirla sin cambiar la marca. Si no se confunden, sigue sin más.
2. **Ajuste fino interactivo (opcional):** Con la opción ganadora, pregúntale si quiere afinar sus detalles visualmente antes de pasarla a las bases. Si acepta, genera un solo archivo HTML interactivo (sin dependencias) sobre la muestra aplicada de esa opción, con selectores y controles deslizables en vivo para los rasgos clave de la marca (colores y acento, escala de tamaños e interlineado, espacios, redondeado de esquinas, bordes y sombras) y un botón «Copiar valores» para que el Director pegue sus ajustes finales en el chat.
3. Con la opción elegida (y los valores ajustados, si hubo), propón su entrada en `Diseño.md` de las bases con `incluir-idea`: la esencia, con el núcleo puesto al día si las rondas lo cambiaron, los colores, también los de la interfaz, las letras, los espacios, las formas y los íconos, y la voz y el tono.
4. Guarda la opción elegida y archiva las demás, como dice «Al terminar» de `../../Comunes/Rondas de Diseño.md`.
5. Dile al Director que el logo va aparte, con `explorar-logo`, y que para aplicar la marca a la web está `explorar-diseno-web`.
