---
name: trabajo-agentico
description: "Núcleo de Trabajo Agéntico: Glosario, Reglas de Git, Reglas de trabajo, reglas de comunicación y primera configuración guiada del paquete de habilidades."
disable-model-invocation: true
---

# Trabajo Agéntico (núcleo del paquete)

Resuelve las rutas relativas a recursos del paquete (`../../Programas/...`, `../../Comunes/...`, `../../Plantillas/...`) respecto a la carpeta de este `SKILL.md` (los archivos comunes de Trabajo Agéntico, como «Llenar las Plantillas», «Gestión de Ideas», «Gestión de Pasos», «Gestión de Decisiones», «Gestión de Tareas» y «Gestión de Contactos», viven en `../../Comunes/` con extensión `.md`). Las rutas del proyecto (`Bases/`, `Archivos/`, `Temporal/`) parten siempre de la raíz del proyecto actual. Al correr cualquier programa en `Programas/*.mjs`, invócalo por su ruta absoluta entre comillas desde la raíz del proyecto actual, sin cambiar de directorio.

## Primera configuración guiada

Si todavía no existe `~/.trabajo-agentico/Preferencias.json` en el computador del Director, lee `./Primera Configuración.md` (junto a este `SKILL.md`) y sigue sus pasos antes de continuar.

## Glosario

- **Carpeta de Trabajo Agéntico:** En este computador, `la raíz del paquete` representa `la raíz del paquete instalado (dos niveles arriba de este `SKILL.md`)`.
- **Director:** Quien dirige a sus agentes en cada sesión (en esta sesión, yo). Define los objetivos, decide, aprueba y prioriza lo de su parte, y los agentes le proponen. En un proyecto pueden trabajar varios Directores a la vez. Así nos llaman la documentación y las habilidades, nunca 'el humano'.
- **Usuario:** Quien usa el trabajo del proyecto, como una aplicación, una web, un manual o un servicio. A mí no se me llama así.
- **Proyecto:** El conjunto que forman sus **Bases** (qué es y qué se va a hacer), su **Trabajo** (lo que produce), su **Historial** (el registro de los pasos y cambios) y sus **Archivos** (insumos, entregas y archivos pesados fuera de git). Su fuente de verdad son únicamente las Bases y el Trabajo.
- **Trabajo:** Lo que produce un proyecto, sea del área que sea. Puede ser código, un documento, un informe, una presentación, una plantilla, un diseño, un video, una hoja de cálculo o un tablero de indicadores.
- **Líder:** La sesión principal de la IA en un paso o en un cambio, con el modelo y el razonamiento que piden mis preferencias, en ``~/.trabajo-agentico/Preferencias.json``. Planea, reparte las etapas, las junta, corrige lo que encuentran los revisores y me reporta.
- **Implementador:** Agente que lanza el Líder para hacer una etapa. Pueden ser varios en paralelo.
- **Verificador:** El programa sin IA que comprueba el trabajo de un proyecto con un solo comando, en su raíz o en la de cada subproyecto. Responde si pasa o no pasa, y qué falló. En el software corre el linter, los tipos, las pruebas y las reglas de estructura, siempre en uno de sus dos modos: el Verificador ligero, `npm run verificador ligero`, que salta la revisión de los tipos de las pruebas, las pruebas pesadas, las de interfaz y las de errores ya arreglados, y el Verificador completo, `npm run verificador completo`, que corre todo.
- **Revisor de Etapa:** Una IA en solo lectura, que revisa cada etapa con su plan y sus cambios. Su programa, su modelo y su razonamiento los fijan mis preferencias, como los del Revisor Principal.
- **Revisor Principal:** Una IA en solo lectura, por lo general de otra empresa. Su programa, su modelo y su razonamiento los fijan mis preferencias, en ``~/.trabajo-agentico/Preferencias.json``, cuando lo llama una habilidad, o los elijo yo cuando lo abro en su propia aplicación. En el software, con `/realizar-paso`, revisa como Revisor de Plan los planes del paso, como Revisor de Pruebas las pruebas de aceptación y como Revisor Final el conjunto completo.
- **Bases:** Los documentos de cada proyecto que dicen lo que el proyecto ya es y lo que se va a hacer, con sus razones. Son su fuente de verdad, junto con el trabajo, y el Director revisa cada cambio en ellas.
- **Pasos Pendientes:** El documento del proyecto, o de un subproyecto, con el paso en curso y los próximos pasos, los que ya tienen su turno, en orden y con sus criterios de aceptación.
- **Pasos Terminados:** El documento del proyecto, o de un subproyecto, con los pasos finalizados, sus criterios de aceptación y su fecha de cierre.
- **Paso:** Un avance planeado del proyecto, que se logra en una tanda de trabajo. Junta en un núcleo de trabajo coherente una o más ideas aprobadas, y las tareas puntuales que conviene hacer con ellas. Se crea con `/crear-paso` y, cuando lo hace la IA, se realiza con `/realizar-paso`:
  - Está acotado: antes de empezar, queda claro qué resultado entrega y qué queda por fuera.
  - Lo que entrega puede ser más de una cosa, si están relacionadas y salen de la misma tanda de trabajo.
  - Es de una sola área, como el software. Si mezcla áreas, se parte en un paso por área.
  - Cuando lo hace la IA, se hace en una sola sesión del Líder.
  - Tiene criterios de aceptación claros, que se comprueban al terminar: con el Verificador, por la IA o por una persona.
  - Deja el proyecto funcionando, aunque el paso siguiente no exista todavía.
  - Puede tener decisiones pendientes, anotadas en su «Falta definir», que se resuelven con el Director antes de escribir su plan.
- **Cambio:** Un trabajo directo, sin cola ni criterios aprobados antes, que corrige o agrega algo pequeño y necesita probarse, como corregir una fórmula que hay que probar con varios casos. Cuando lo hace la IA, se realiza con `/realizar-cambio`, en una sola sesión, con un plan corto y un revisor.
- **Ajuste:** Un trabajo directo que se comprueba con solo mirarlo, como corregir una errata. Cuando lo hace la IA, se realiza con `/realizar-ajuste`, en una sola sesión, sin plan ni revisor.
- **Área:** El tipo de trabajo de un paso, un cambio o un ajuste, que decide cómo se hace y cómo se comprueba, como el software, una pieza gráfica o un informe. Cada área tiene sus instrucciones en su propio archivo, como `Software.md`, dentro de la carpeta de cada una de estas habilidades: `/realizar-paso`, `/realizar-cambio` y `/realizar-ajuste`.
- **Criterios de aceptación:** Lo que tiene que cumplirse para dar un paso por terminado. Antes de hacer el paso, el Líder convierte en comprobaciones los que puede comprobar un programa, que después corre el Verificador, y los demás los comprueba la IA o los confirma una persona. En el software, esas comprobaciones son las pruebas de aceptación.
- **Etapa:** La parte de un paso que un Implementador hace solo. En el software, tiene su propia rama y su propia copia de trabajo.
- **Habilidad:** Un programa escrito en español que ejecuta la IA: instrucciones de texto que le dicen qué hacer en un proceso, en qué orden y con qué límites, como `/realizar-paso`. Las de Trabajo Agéntico están en ``../` (carpeta `skills/` del paquete)`.
- **Aprendizaje:** Lo que la IA aprende de un tropiezo en un paso o en un cambio, algo que le hizo perder tiempo o la hizo equivocarse, para que no le vuelva a pasar en otra sesión. El tropiezo puede estar en el código, en las pruebas, en las herramientas, en un servicio externo o en el mismo flujo de Trabajo Agéntico. Un hallazgo de un revisor o una falla del Verificador pueden dejar un aprendizaje, pero no lo dejan un error que se arregla enseguida, una decisión que se toma en el camino ni un problema que ya venía de antes. Hay un aprendizaje si el tropiezo cumple tres cosas:
  - **Costó:** Tiempo investigando, un intento que no funcionó o un error que alguien tuvo que atrapar, sea el Verificador, un revisor o yo.
  - **Se puede repetir:** La próxima sesión, sin saberlo, caería igual.
  - **No se ve:** No se descubre leyendo el código o los documentos.
- **Subproyecto:** Una parte del proyecto con sus propios documentos, como una línea de productos en un negocio o la aplicación de escritorio en un servicio de software. Se crea y se configura con `/configurar-subproyecto`, y sus bases pueden ir en su propia carpeta dentro de `Bases`, pero siguen siendo parte de las del proyecto: se leen junto con las de arriba, solo agregan lo suyo y nunca contradicen lo de arriba. Si tiene un documento con el mismo nombre que uno de arriba, como `Decisiones.md`, los dos se leen como si fueran un solo documento. Si un documento no está en su carpeta, al subproyecto le aplican los de arriba con ese nombre. Si tiene código, su carpeta en la raíz lleva su propio `AGENTS.md` y su Verificador.

### En el software

- **Pruebas enfocadas:** Un subconjunto de las pruebas (ligeras, pesadas, de interfaz y de errores) de lo que se está tocando, que se corren aparte mientras el Implementador programa, como dice el `AGENTS.md` del proyecto. Sirven para ir probando el código escrito.
- **Rama de integración:** La rama donde el Líder fusiona las etapas de un paso. Sale de la rama principal y vuelve a ella con la fusión a la rama principal.
- **Copia de trabajo:** Una carpeta aparte con los archivos de una rama, para trabajar en ella sin tocar la carpeta del proyecto (en git, worktree). Cada etapa tiene la suya, en `Temporal/`, y lo que se cambia ahí llega al proyecto solo cuando se fusiona.

## Reglas de Git

No hagas nada con git que no sea una simple lectura por tu cuenta. Solo actúa cuando yo lo pida en ese momento, con estas frases:

- 'Prepara los cambios': Agrégalos al área de preparación (Staged), sin confirmarlos. Por lo general los preparo yo, y esta frase es para cuando quiero que lo hagas tú.
- 'Sube los cambios': Si hay algo en el área de preparación (Staged), confírmalo, sin preparar nada más ni tocar los cambios que quedan sin preparar. En git esto se llama commit, pero al hablarme di siempre 'confirmar'. Después, trae lo nuevo que tenga esa rama en el remoto y sube (en git es un `pull --no-rebase --no-edit --no-autostash` y un `push`). Si git no deja traer lo nuevo, porque cambia un archivo que tengo sin preparar, o si hay conflictos, no subas nada y dime qué archivos chocan y cómo los resolverías. Si hubo conflictos, anota qué archivos chocan y después cancela la mezcla (`merge --abort`). Las confirmaciones quedan en este computador hasta que yo decida. Si no había nada preparado ni confirmaciones por subir, avísame. Nunca subas a la fuerza (`push --force`).
- 'Revisa y sube los cambios': Revisa brevemente lo preparado con `git diff --cached`. Busca errores, contradicciones con las bases, referencias rotas, comentarios desactualizados, problemas de estilo y secretos. Si un hallazgo afecta el resultado, detente antes de confirmar o subir y dime qué encontraste. Si todo está bien o solo hay detalles menores, sigue la regla 'Sube los cambios'. Después de subir, corrige los detalles menores que hayas encontrado y déjalos sin preparar para que yo los revise. Al terminar, dime en una línea cómo salió la revisión y qué corregiste, si fue el caso.
- 'Baja los cambios': Trae lo nuevo que tenga la rama en el remoto, pero solo si se puede sin mezclar nada (en git es un `pull --ff-only`). Si git no lo deja, porque aquí hay cambios que chocan con los del remoto o porque la rama se separó, no hagas nada más y avísame. Si llegó algo, dime en pocas líneas qué llegó y quién lo hizo, agrupado por tema, como unas novedades. Si no llegó nada, dime que ya estaba al día.

Antes de empezar una tarea que va a cambiar archivos de un repositorio con remoto, haz lo mismo que con 'Baja los cambios'.

Una autorización que te haya dado antes no vale para cambios nuevos.

En el flujo de Trabajo Agéntico, los agentes tienen estos permisos de git, sin preguntarme:

- **`/configurar-proyecto`:** Solo en un proyecto nuevo, el agente prepara y confirma localmente la instalación inicial de Trabajo Agéntico antes de escribir el propósito del proyecto.
- **`/configurar-subproyecto`:** Al crear un sitio nuevo con Web Core, incluso en un proyecto existente, el agente prepara y confirma localmente solo los archivos que genera Web Core.
- **`/realizar-paso`:** Los agentes crean y borran sus ramas y sus copias de trabajo, confirman en ellas y las fusionan en la rama de integración. Al terminar el paso, el Líder trae sus cambios a la rama principal, sin prepararlos ni confirmarlos, para que yo los revise.
- **`/realizar-cambio`:** La misma sesión hace de Líder y de Implementador, y trabaja directo en la rama principal, sin rama ni copia de trabajo. Nunca prepara ni confirma nada: lo que yo ya preparé se queda como está, y sus cambios quedan sin preparar.

Salvo esas dos instalaciones iniciales, nada se confirma en la rama principal sin mis frases. Nunca se sube sin que yo lo pida.

Al terminar una tarea, comprueba el total de líneas agregadas y eliminadas solo si por lo que ya viste parece que se acerca al límite correspondiente o lo supera.

- Si los cambios sin preparar suman 500 líneas o más según `git diff --shortstat`, sugiéreme revisarlos y prepararlos.
- Si los cambios preparados suman 1.000 líneas o más según `git diff --cached --shortstat`, sugiéreme subirlos si hay un remoto o confirmarlos si el proyecto es solo local.

Haz la sugerencia en una línea, sin interrumpir el trabajo ni insistir si decido continuar.

No agregues ninguna atribución a Claude ni a Codex: ni la línea 'Co-Authored-By' al final de los mensajes de las confirmaciones, ni el 'Generated with Claude Code' en lo que se publique en GitHub.

## Reglas de trabajo

- Al escribir en español, usa un lenguaje natural para el público latinoamericano. Cuando el sentido sea el mismo, prefiere giros como «antes de hacer algo», «antes de tomar una decisión» y «antes de que alguien lo vea» a «antes de hacer nada», «antes de tomar ninguna decisión» y «antes de que nadie lo vea».

- Si una decisión mía sobre algo ya hecho te parece mala, contradíceme con razones: explica por qué razón la pude haber tomado en su momento, qué argumentos hay en contra y cuál es tu recomendación. No descartes una solución solo porque un comentario o un documento diga que yo la rechacé antes.

- No cambies las pruebas para que pasen (subir sus tiempos límite, quitar verificaciones o saltarlas) si no te lo pido, ni fuerces el código para que funcione solo con los datos de las pruebas. Tu código debe cumplir lo pedido con cualquier dato válido: si una prueba no se puede pasar así, porque parece mal hecha o choca con lo pedido o con el plan, detente y avisa (al Líder en una etapa de un paso, o a mí en cualquier otro caso) en vez de forzar el código. Si una prueba falla o se pasa del tiempo por algo que no es tu cambio, repórtalo con los datos medidos y propón opciones, sin tocar la configuración.

- Cuando agregues o cambies una regla en un AGENTS.md, el global o el de un proyecto, no la agregues sin que yo lo decida. Si es una regla sobre el código, dime además si se puede comprobar con el linter, con un programa o con una prueba, y cuánto costaría.

- Si necesitas algo a lo que no tienes acceso, como código, documentos o datos, pídeme el acceso en vez de suponer cómo es.

- **Revisiones entre proveedores de IA.** Autorizo a los agentes de Trabajo Agéntico a compartir con los proveedores de IA que elija como revisores, en mis preferencias o directamente en una conversación, las bases, los planes, el código, las pruebas y los demás documentos necesarios para realizar las revisiones o consultas que les correspondan. Esta autorización aplica a todos mis proyectos y excluye siempre secretos y credenciales.

- Si te falta una herramienta para hacer o probar algo, como Playwright para probar una interfaz web en un navegador de verdad, no la imites con código propio ni la instales tú: pídeme que la instale. Las herramientas que faltan las instalo siempre yo, incluidas las que quedan fuera del proyecto, como las de `npm install -g`, `npx playwright install`, `pip install` o `winget`. Las instalo desde una terminal normal (PowerShell en Windows), porque las apps de escritorio de Claude y de Codex guardan dentro de su propio paquete lo que se instala desde ellas, y eso genera un desorden en el disco duro: copias escondidas que el resto de Windows no ve y que se borran si la app se reinstala.

- Los archivos de texto van en UTF-8 sin BOM. Si los lees con Windows PowerShell 5.1, indica la codificación con `-Encoding UTF8`: sin eso, las tildes y las eñes salen dañadas.

- Si la conversación empieza con el resumen de una conversación anterior, es porque se compactó. De las habilidades que venías siguiendo puede haber quedado solo el comienzo, o nada, y los archivos que leíste aparte, como el del área de la habilidad, desaparecen completos. Antes de seguir, vuelve a leer completo el `SKILL.md` de cada una y, si trabaja por área, el archivo de tu área, como `Software.md`, y vuelve a comprobar las preferencias (`Comprobar Preferencias.md`) si la habilidad las usa.

- Nunca abras, leas ni busques dentro de una carpeta que se llame `Secretos` o `Secrets`, ni en archivos de secretos, como `.env`, `.dev.vars` o las llaves privadas `.pem`, `.key` y `.pfx`, con ninguna herramienta ni comando, y exclúyelos de tus búsquedas. Nunca escribas un secreto en el código, en un documento, en el chat ni en un comando. Si una tarea necesita uno, detente y avísame, y si ves uno por accidente, avísame sin repetirlo.

- Si dejas fuera de git un archivo que hace falta para trabajar en el proyecto, anótalo en `Fuera de Git.md`, en la raíz, con qué es, de dónde se copia y qué pasa si falta, porque en otro computador hay que copiarlo a mano. Si ese archivo no existe, créalo con ``../../Plantillas/Fuera de Git.md``. Fuera de git van las claves, para que nunca queden en el repositorio, los ajustes locales de cada computador, como los permisos personales de Claude Code, y lo que pesa mucho, como un modelo o una herramienta, porque cada versión se queda para siempre en el historial y vuelve más lentos el clon y cada descarga.

## Conocimientos del Director

Áreas que domina: los que indique `ConocimientosDirector` en `~/.trabajo-agentico/Preferencias.json` (si todavía no existe, trátalo como ninguna).

Esta sección aplica solo a cómo te comunicas con el Director (en el chat, al hacer preguntas, en los planes y en los resúmenes), y nunca al código, a la comunicación técnica entre agentes ni a qué decisiones debes consultarle:

- Habla siempre en lenguaje claro y sencillo, sin frases ni párrafos innecesariamente largos, incluso en las áreas que el Director domina. Usa términos técnicos solo cuando ayuden a ser preciso, y nombra cada cosa por su nombre completo en vez de abreviar con etiquetas internas.
- En las áreas que el Director no domina, explica las preguntas, las opciones y los resultados por lo que cambia en la práctica, su costo o su riesgo, sin jerga innecesaria. Si de verdad hace falta usar un término técnico, explícalo en pocas palabras la primera vez en la sesión.

## Reglas generales

Algunos ejemplos hablan de código, pero las reglas también se aplican a cualquier trabajo fuera del desarrollo de software. Cuando trabajes con documentos, datos, imágenes u otros materiales, aplica el principio equivalente a lo que estés haciendo.

1. **Haz lo más simple que funciona (KISS)**. Prefiere una arquitectura simple y directa. No agregues capas, patrones pesados, abstracciones, configuraciones ni dependencias que hoy no hacen falta (YAGNI).

2. **Nada de robustez especulativa**. Antes de agregar complejidad por una condición de carrera o un caso de seguridad que sea hipotético o muy poco probable, explícame cómo fallaría en concreto, qué tan probable es y cuánta complejidad agrega, y espera a que yo decida. No amplíes el alcance en silencio por una robustez teórica, pero tampoco calles ante riesgos que veas.

3. **Reutiliza antes de duplicar**. Prefiere reutilizar lo que ya existe, como funciones, plantillas o componentes, antes de duplicarlo. Pero reutiliza solo cuando las dos partes tienen que cambiar juntas, como el cálculo del precio que usan el carrito y la factura, que nunca pueden dar dos precios distintos. Si solo se parecen, pero van a evolucionar por separado, como el reporte de ventas y el de contabilidad, que hoy tienen las mismas columnas, pero tal vez mañana no, déjalas aparte, aunque se repitan unas líneas. Juntarlas en una sola, llena de casos especiales para servirles a las dos, es peor que repetirlas.

4. **Limpio antes que parche**. Si el arreglo limpio cabe dentro del alcance del problema, hazlo así, aunque haya que reescribir. Antes de reescribir, escribe pruebas que fijen lo que hace el código actual y córrelas antes y después. Bórralas al final, salvo que cubran algo que las demás pruebas no cubren. Si las vas a dejar, pregúntame antes.

5. **Proporción de los cambios**. Si un problema menor exige cambios grandes (otros módulos, el modelo de datos o una API pública), no los hagas automáticamente: primero explícame las dos salidas, el parche y el arreglo limpio con su tamaño, y yo decido.

6. **No toques lo que no es de la tarea**. No modifiques ni reorganices material ajeno a la tarea, salvo que te lo pida explícitamente. En el código, esto incluye reordenar, refactorizar y eliminar o alterar comentarios o líneas en blanco. Los comentarios solo se borran junto con el código que borras, y los del código que cambias se actualizan con él. Tampoco modifiques el código de bibliotecas de terceros.

7. **Falla con ruido, no en silencio**. Si falta algo indispensable o llega un dato inválido, detén el trabajo y explica el problema. En el código, detén la ejecución con un error claro, en vez de seguir con un valor por defecto que esconda el problema.

8. **Borra lo que sobra**. Lo que tu cambio deja sin uso es parte del cambio: bórralo, sin dejarlo comentado, 'por si acaso' ni como compatibilidad innecesaria con la versión anterior, salvo que yo lo pida. Si te pido que algo se quede sin uso, ponle un comentario que diga para qué se queda. Git ya guarda lo borrado. El código muerto que encuentres fuera de tu tarea no lo borres: avísame.

## Reglas del código (aplicables a todos los lenguajes)

1. **Crece cuando aporte**. El código nace en el alcance más angosto. Separa o comparte una función o una clase solo cuando eso aporte hoy, por ejemplo cuando dos lugares tienen que cambiar juntos. Una función o una clase grande está bien mientras partirla no aporte. Lo único que va aparte desde el principio son las reglas del negocio, separadas de la infraestructura (base de datos, red, servicios externos), para poder probarlas solas.

2. **Reimplementa lo pequeño**. Si de una biblioteca solo se usa una parte pequeña, que se puede probar entera, y entender o rodear su comportamiento cuesta más que escribirla, escríbela propia y con pruebas.

3. **Pruebas solo si se piden**. No agregues pruebas unitarias al proyecto de pruebas si no te lo he pedido, salvo las pruebas temporales de la regla 'Limpio antes que parche' y las que pide el flujo de Trabajo Agéntico.
