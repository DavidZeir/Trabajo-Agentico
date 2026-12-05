---
name: explorar-logo
description: Explora en rondas el logo de un proyecto a partir de su marca en Diseño.md. Varios agentes proponen primero muchas ideas en bocetos rápidos, el Director dice las que más le gustan y esas se dibujan en SVG limpio con hoja de prueba (mirando sus propias capturas antes de entregar), hasta que el Director escoge una, con ajuste fino interactivo opcional antes de guardarla en Diseño.md con incluir-idea. Solo la invoca el Director.
argument-hint: "[lo que se busca en el logo, opcional]"
disable-model-invocation: true
---

# Explorar el logo

Pedido: $ARGUMENTS

Exploras el logo de un proyecto en rondas a partir de su marca en `Diseño.md`. Si el proyecto todavía no tiene marca, sugiere empezar por `explorar-marca` (aunque puedes seguir si el Director prefiere definir el logo primero).

## 1. Antes de empezar

1. Comprueba las preferencias del Director como dice `<Trabajo Agéntico>/Habilidades/Comprobar Preferencias.md`. Aquí cuentan el modelo y el razonamiento del Líder (tu sesión) y los del Implementador (los agentes de los bocetos y de las opciones).
2. Lee `<Trabajo Agéntico>/Habilidades/Rondas de Diseño.md`, que vale para toda la exploración, también para la ronda de bocetos.
3. Lee `Justificación.md` (para qué existe el proyecto y para quién es) y `Diseño.md` (esencia, colores, letras, formas y carácter). Si el proyecto ya tiene un logo actual (o texto en la sección «El logo» de `Diseño.md`), pregúntale al Director si quiere partir de él o empezar desde cero. Si elige empezar desde cero, omite la sección «El logo», los archivos del logo anterior y la fuente con que está escrito su nombre (también donde `Diseño.md` la trae como letra de la marca) al pasar contexto a los agentes de las rondas, para que cada uno pueda proponer otra.
4. Pregúntale al Director lo que no haya dicho en el pedido:
   - **Formato:** Símbolo solo (isotipo), símbolo más nombre (imagotipo), monograma (iniciales), solo tipográfico (logotipo) o probar varios formatos en la ronda de bocetos.
   - **Dirección y límites:** Si busca algo geométrico/minimalista, tipográfico o ilustrativo/orgánico, y qué clichés o símbolos quiere evitar.
5. Escribe el encargo en cinco a diez líneas (qué debe comunicar el logo, para quién, formato y qué evitar). Muéstraselo al Director y espera su visto bueno.

## 2. La ronda de bocetos

Un logo es ante todo una idea. Por eso, antes de dibujar ninguno en serio, se buscan muchas ideas en bocetos rápidos.

1. Lanza 5 agentes al mismo tiempo, salvo que el Director pida otro número, con el modelo y el razonamiento de `Implementador` en las preferencias. Cada uno recibe el encargo y lo de `Diseño.md` que le toca, y queda libre: no le asignes una dirección, un recurso visual ni una referencia. Ninguno ve lo de los demás.
2. Cada agente entrega una hoja en HTML, en `Temporal/diseno-logo/bocetos/agente-N/`, con 10 bocetos de ideas distintas entre sí, en SVG, rápidos y sin pulir, cada uno con una línea que dice su idea. Aquí cuenta la idea, y no el acabado. Toma una captura de su hoja y la mira, solo para comprobar que cada boceto se entiende.
3. Arma una página con todas las hojas, `Temporal/diseno-logo/bocetos/index.html`, con los bocetos numerados, y dale al Director el enlace. Dale también la lista de las ideas con las veces que salió cada una.
4. Espera al Director, que dice los bocetos que más le gustan. Si no le gusta ninguno, la ronda de bocetos se repite con sus comentarios.

## 3. Las rondas de dibujo

Cada boceto que el Director escogió es una opción de la primera ronda, y su idea es su dirección. Desde ahí, sigue `<Trabajo Agéntico>/Habilidades/Rondas de Diseño.md`. Además de las fuentes de marca de ese archivo, usa estas referencias gratuitas de logos:

- **[Logobook](https://logobook.com/):** Archivo de símbolos y marcas en blanco y negro, ordenado por forma, letra, naturaleza e industria (geometría pura sin distracciones).
- **[Logosystem](https://logosystem.co/):** Biblioteca contemporánea filtrable por tipo (símbolo, monograma, logotipo), estilo, color e industria.
- **[Logo Design Love](https://www.logodesignlove.com/):** Casos reales de diseño de logos con explicación del concepto y las decisiones.
- **[Brand Archive](https://brandarchive.xyz/):** Repositorio de marcas y logos vistos en aplicaciones reales (web, impresión y paleta).
- **[Logopond](https://logopond.com/):** Galería abierta con mucha variedad de conceptos contemporáneos (útil para explorar ideas, filtrando calidad a criterio).

Cada opción la construye su agente:

- **SVG nativo limpio:** Escribe el logo en SVG puro, con `viewBox` explícito sobre una rejilla ordenada, geometría limpia y pocos nodos (`logo.svg`, y `logo-icono.svg` solo si tiene símbolo independiente). Si el encargo pide una ilustración orgánica compleja que no queda bien en SVG a mano, avísale al Director para decidir si conviene generarla como imagen y vectorizarla aparte (por ejemplo con `vtracer`).
- **Hoja de prueba e inspección visual obligatoria:** Cada opción incluye una página HTML que muestra su logo en:
  - **Tamaño:** Uno solo, normal (unos 256 px). El favicon y los demás tamaños pequeños vienen después, con el logo ya elegido.
  - **Presentación:** Sobre su fondo principal (el que mejor lo destaque según `Diseño.md`) y como avatar en redes.
  - **Con el nombre (si aplica):** Usando las letras y colores de `Diseño.md`.
  - **Mirar antes de entregar:** Cada agente debe abrir su hoja de prueba, tomar capturas y **mirarlas visualmente** para corregir trazos torcidos, desalineaciones o pesos ópticos raros. Nunca entregues un SVG escrito a ciegas.

## 4. El final

1. **Ajuste fino interactivo (opcional):** Cuando el Director escoja la opción ganadora, pregúntale si quiere afinar detalles visualmente antes de cerrar. Si acepta, genera un solo HTML interactivo (sin dependencias) sobre esa opción con controles en vivo (grosor de trazo, redondeado, proporción entre símbolo y texto, espaciado y colores sobre fondo claro y oscuro) y un botón «Copiar valores» para aplicar el ajuste final al SVG.
2. **Archivo final:** Deja limpio el SVG definitivo de la opción elegida (`logo.svg`, y `logo-icono.svg` si tiene símbolo independiente). Si el SVG lleva texto con una fuente externa, conviértelo a trazos (`<path>`) o avísale al Director de qué fuente depende para que no cambie de letra al abrirlo en otro programa.
3. **Entrada a las bases:** Con la opción elegida, propón con `incluir-idea` la sección «El logo» en `Diseño.md` (su concepto). El tamaño mínimo legible se anota después, cuando se hagan el favicon y los demás tamaños pequeños.
4. **Guardar y archivar:** Guarda la hoja elegida, con su SVG definitivo, y archiva las demás, como dice «Al terminar» de `<Trabajo Agéntico>/Habilidades/Rondas de Diseño.md`.
