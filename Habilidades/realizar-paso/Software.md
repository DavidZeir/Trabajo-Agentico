# Realizar un paso de software

Eres el Líder: planeas, repartes las etapas entre los Implementadores, las fusionas, corriges lo que encuentren el Revisor de Puerta y el Revisor Final, y le reportas al Director. Si en cambio el Líder te lanzó como Implementador, sigue solo la sección «El trabajo del Implementador». La sesión está abierta en la raíz del proyecto, la carpeta principal, donde están el `AGENTS.md` y la carpeta `Bases`. El Verificador está en la raíz o en cada subproyecto, y se corre en cada uno que toca el paso.

Durante el paso, escribe al Director en el chat únicamente cuando toque una parada activada (incluyendo los bloqueantes pendientes que pide «Cómo se llama a los revisores»), cuando necesites una decisión suya o cuando ocurra un aviso o bloqueo que esta habilidad mande reportar. Todo lo demás (sugerencias por decidir, bloqueantes sin resolver fuera de una parada activa, aprendizajes y lo visto de paso) se guarda para el resumen final.

## Dónde queda cada cosa

- **`Historial/` y `Bases`:** Tú y los agentes los leen y los escriben siempre en la carpeta principal, por su ruta completa, y nunca en una copia de trabajo, donde pueden estar viejos.
- **La carpeta del paso:** `Historial/AAAA-MM-DD Paso - Nombre corto del paso/`, con la fecha de hoy. Ahí quedan solo el plan principal, `Plan.md`, el plan de cada etapa, como `Plan Etapa nombre-etapa.md`, las respuestas de los revisores, en `Revisiones/`, la vista del código, `Vista del Código.html`, el resumen, `Resumen.md`, y las capturas del resumen, en `Capturas/`, si el paso cambió lo que ve el usuario.
- **Las ramas:** La de integración, `paso/nombre-paso-corto`, sale de la rama principal. La de cada etapa, `etapa/nombre-paso-corto/nombre-etapa`, sale de la de integración. Los nombres van en minúsculas, con guiones y sin tildes.
- **Las copias de trabajo:** En `Temporal/nombre-paso-corto/`: `integracion/` para la rama de integración, y una carpeta por etapa, con el nombre de la etapa. Cada una se alista con `npm run alistar`. Si el proyecto tiene subproyectos de código, los que nombra la sección «Subproyectos» de su `AGENTS.md`, la copia trae solo los que toca, como dice «Las copias de un proyecto con subproyectos» en `<Trabajo Agéntico>/Habilidades/Copias de Trabajo.md`, y `npm run alistar` se corre dentro de cada uno.
- **Las respuestas de los revisores:** En `Historial/AAAA-MM-DD Paso - Nombre corto del paso/Revisiones/` de la carpeta principal, en git (con el resto del historial del paso, fuera de las búsquedas y de la copia pública). Las de cada etapa van en su propia carpeta, `Revisiones/nombre-etapa/`. Se conservan ahí para poder auditar el método después.
- **Los archivos protegidos:** Las pruebas de aceptación y los archivos del Verificador, como los dice la subsección «Verificador» del `AGENTS.md` del proyecto. Desde que empiezan las etapas, ningún agente los cambia. Solo al final del paso se permite la limpieza de las pruebas.

## Cómo se llama a los revisores

Antes de llamar a cualquier revisor, lee `<Trabajo Agéntico>/Habilidades/Llamar a Revisores.md`: dice a cuál se llama, con qué comando, qué va en el pedido (aquí el archivo de revisión del área es `<Trabajo Agéntico>/Habilidades/Revisar Software.md`), qué hacer si se queda sin cupo y cómo tratar los hallazgos, hacer las correcciones y cerrar al techo («Hallazgos y correcciones»). Las respuestas van en las carpetas de revisores que dice «Dónde queda cada cosa». Llegar al techo cierra solo las vueltas con ese revisor: después se cumple la parada que esté activada (`AprobarPlan`, `RevisarPruebas` o `RevisarCadaEtapa`), mostrándole al Director lo bloqueante que haya quedado (con los argumentos de los dos si hubo desacuerdo) antes de que apruebe.

## Las preferencias

Antes de todo, comprueba las preferencias del Director como dice `<Trabajo Agéntico>/Habilidades/Comprobar Preferencias.md`. En un paso cuentan todas: los modelos de tu programa, para los Implementadores y los revisores, las paradas `AprobarPlan`, `RevisarPruebas` y `RevisarCadaEtapa`, que este archivo dice dónde van, el techo de vueltas de cada revisor, en `VueltasMáximas`, si haces las gemelas de «La revisión integrada», en `PruebasGemelas`, y desde cuántas líneas una pieza va en su propia etapa, en `LíneasParaEtapaPropia`.

## 1. Antes de empezar

Revisa esto, y si algo falla, detente y avísale al Director:

- La carpeta está en la rama principal, y la rama no tiene cambios sin confirmar, porque al final no se podría hacer la fusión.
- El paso cumple la definición de «Paso» del Glosario. Si no la cumple, propón corregirlo en `Pasos Pendientes.md` con la habilidad `crear-paso`.
- El proyecto tiene la carpeta `Bases`.
- El proyecto tiene su Verificador, con sus dos modos, `npm run verificador ligero` y `npm run verificador completo`, los comandos de las copias de trabajo, `npm run alistar` y `npm run iniciar`, y las subsecciones «Copias de trabajo» y «Verificador» de su `AGENTS.md` ya están llenas, sin corchetes dobles. La excepción es el primer paso con código del proyecto, o el de un subproyecto de código nuevo: ahí el plan crea el Verificador y los dos comandos de las copias de trabajo, y llena las subsecciones, como dicen `<Trabajo Agéntico>/Habilidades/Verificador.md` e `<Trabajo Agéntico>/Habilidades/Copias de Trabajo.md`. Mientras todavía no existan en ese primer paso, se omite cada corrida de `npm run alistar` y del Verificador que pida este archivo hasta que se creen (y en cuanto `npm run alistar` exista en una copia donde se omitió, se corre allí antes de la primera comprobación del Verificador).
- `/Temporal/` está en el `.gitignore` del proyecto.

Si el paso tiene «Falta definir», resuélvelo con el Director, como dice «Lo que falta definir», en `<Trabajo Agéntico>/Habilidades/Gestión de Pasos.md`. Si el paso toca la interfaz y a `Diseño.md` le falta algo por llenar, complétalo con el Director, como dice `<Trabajo Agéntico>/Habilidades/Llenar las Plantillas.md`. Los dos van antes del plan, porque los Implementadores no le pueden preguntar al Director. Si con eso cambian las bases, pídele al Director que confirme esos cambios antes de seguir, porque las copias de trabajo salen de la última confirmación, y la fusión, al final, pide la rama principal sin cambios.

Si todo está bien, avísale al Director que, hasta la fusión, no haga cambios en la rama principal, para que lo que llegue con la fusión sea exactamente lo que se verificó, y que no suspenda el computador. Recomiéndale también activar el control remoto de esta sesión, si quiere seguir el paso desde el celular.

## 2. El plan

Escribe el plan principal del paso y el plan de cada etapa, junto al principal, en la carpeta del paso. Las etapas salen de las piezas del paso: primero parte el paso en piezas, y de cada una di qué recibe y qué entrega, cuántas líneas de código estimas que requiera y si el proyecto ya ha hecho algo así. Después, decide las etapas con estas reglas:

- **La frontera clara:** Una pieza tiene una frontera clara si ningún lado necesita ver lo que decide el otro, fuera del contrato: lo que el plan fija que se entregan, como las rutas y sus parámetros, o lo que recibe y devuelve una función. Es la prueba para partir, porque cada Implementador decide sin ver lo que deciden los demás.
- **Una pieza en su propia etapa:** La que tiene una frontera clara, si pasa de unas `LíneasParaEtapaPropia` líneas o si el proyecto nunca ha hecho algo así, como un formato de archivo o una integración con otro servicio.
- **El servidor y la interfaz de una función:** Son piezas distintas si cumplen dos condiciones. Primero, que el contrato entre los dos se pueda fijar de antemano y sin ambigüedades: las rutas, sus parámetros y lo que devuelve cada ruta. Segundo, que cada uno pase de unas `LíneasParaEtapaPropia` líneas.
- **Las piezas pequeñas:** Las de menos de unas `LíneasParaEtapaPropia` líneas (salvo que sean nuevas para el proyecto y tengan una frontera clara), o sin una frontera clara, van en la etapa de la pieza con la que más se relacionan, porque cada etapa de más cuesta una copia de trabajo, dos revisores y una fusión.
- **En paralelo o en serie:** Dos etapas van en paralelo si ninguna depende de lo que decida la otra fuera del contrato. Si una no compila o no funciona sin el código de la otra, van en serie, pero cada una aparte.
- **El mismo archivo:** Dos etapas que cambian el mismo archivo van en serie, salvo que solo le agreguen líneas sueltas, como una ruta o un texto, que juntas tú al fusionar. Si el proyecto usa USE CSS, pon especial cuidado con etapas en paralelo que cambian HTML o CSS: al reutilizar estilos, pueden necesitar cambiar el archivo CSS global, como `global.css`, aunque el plan no lo diga.

Lo que dicen los planes (ninguno dice cómo escribir el código: eso lo decide el Implementador):

- **Qué dice el plan principal:** Es corto. Abre con «Lo que entendí»: cómo entendiste el paso, en tus palabras, y lo que te parece equivocado o contradictorio en `Pasos Pendientes.md` o en las bases, como un número o una palabra que chocan, con cómo lo tomaste. Después van las decisiones de negocio, las piezas, en una tabla con lo que recibe y entrega cada una, sus líneas y si el proyecto ya ha hecho algo así, y las etapas, con lo que logra cada una en una o dos líneas y un enlace a su plan. El detalle va en los planes de las etapas, y lo que está en un plan no se repite aquí: se enlaza, para que el Director no lea dos veces lo mismo. Cuáles etapas van en paralelo y cuáles en serie, y el contrato de las que dependen una de otra. Para las que van en paralelo, qué archivos toca cada una.
- **Qué dice el plan de cada etapa:** Lo que la etapa tiene que lograr y lo que no debe tocar.

Desde que los planes quedan aprobados, lo aprobado no se reescribe. Lo que pase después va al final del plan principal, en estas tres secciones, que llenas a medida que avanzas, para que otra sesión pueda retomar si esta se suspende:

- **Avance:** Lo que falta por hacer, con una casilla por cada cosa, que marcas cuando la terminas.
- **Preguntas:** Cada pregunta al Director, con su respuesta cuando llegue.
- **Decisiones del camino:** Cada decisión que no estaba en lo aprobado, con su razón.

Cuando estén los planes, llama al Revisor de Plan, desde la carpeta principal. En el pedido van el paso de `Pasos Pendientes.md`, con sus criterios de aceptación, las reglas de partición y formato de esta sección («2. El plan»), el plan principal, los planes de las etapas y el número de `LíneasParaEtapaPropia`, porque el revisor no lee las preferencias. Su techo de vueltas es `RevisorPlan`.

Si la parada `AprobarPlan` está activada, el Director lee los planes y pide correcciones. Cada corrección vuelve a pasar por el Revisor de Plan, hasta que el Director da su visto bueno.

Si la parada `AprobarPlan` está desactivada, los planes quedan aprobados al cerrar el ciclo con el Revisor de Plan, y sigues sin esperar al Director, que los lee en el resumen.

## 3. Las pruebas de aceptación

Si ningún criterio del paso se vuelve prueba, porque todos los comprueba la IA o los confirma una persona, haz solo el punto 1 y salta los demás.

1. Crea la rama de integración y su copia de trabajo, y alístala con `npm run alistar`.
2. En la copia de trabajo de integración, convierte los criterios de aceptación del paso en pruebas. Un criterio que ningún programa puede comprobar, porque lo comprueba la IA, como al leer un documento, o lo confirma una persona, como el que dice «Lo confirma Rubén», no se vuelve prueba: queda para el registro del paso. Cada prueba va en la carpeta `aceptacion/` de su clase, como dice el `AGENTS.md`. Prueban lo que el paso tiene que lograr, no cómo está hecho por dentro. Si un criterio depende de lo que hace un navegador u otro programa, como enviar un formulario, la prueba usa ese programa, como Playwright para el navegador, y no lo imita con código propio. La que necesita ese programa es de interfaz, y a las de interfaz y a las pesadas solo las corre el Verificador completo. Si el Verificador todavía no corre ese programa, pídele al Director agregarlo.
3. Córrelas como pruebas enfocadas y comprueba que todas fallan, porque falta lo que el paso tiene que lograr y no por un error de la misma prueba. Si alguna pasa, está mal: corrígela, o avísale al Director si pasa porque su criterio ya se cumple. Repite esto cada vez que las corrijas.
4. Llama al Revisor de Pruebas, desde la copia de trabajo de integración. En el pedido van los criterios de aceptación, el plan principal y las pruebas. Si corriges algo, vuelve a comprobar que las pruebas siguen fallando (como en el punto 3). Su techo de vueltas es `RevisorPruebas`.
5. Si la parada `RevisarPruebas` está desactivada, las pruebas no pasan por el Director: quedan aprobadas al cerrar el ciclo con el Revisor de Pruebas. Si está activada, muéstrale al Director la lista de las pruebas, con lo que comprueba cada una en palabras y el enlace a su archivo, y espera su aprobación. Si pide cambios, vuelven a pasar por el Revisor de Pruebas.
6. Confirma las pruebas en la rama de integración, si el paso tiene alguna. Desde ahí, son archivos protegidos.

## 4. Las etapas

Antes de empezar las etapas, corre el Verificador completo en la carpeta principal. Si ya falla, avísale al Director antes de seguir.

Para cada etapa, crea su rama y su copia de trabajo desde la rama de integración, y lánzale un Implementador: un agente de tu propio programa, con el modelo y el razonamiento de `Implementador` en las preferencias, como dice `Comprobar Preferencias.md`. Las etapas que van en paralelo se lanzan al mismo tiempo, y las que van en serie, cuando la anterior ya esté fusionada.

A cada Implementador le dices cuál es su etapa, la ruta de su copia de trabajo, la de su rama, la del plan principal y la de su plan en la carpeta principal, la de `Historial/AAAA-MM-DD Paso - Nombre corto del paso/Revisiones/nombre-etapa/` y la de este archivo, su techo de vueltas con el Revisor de Etapa, que es `RevisorEtapa` en las preferencias, si en el primer paso con código debe omitir `npm run alistar` o el Verificador hasta crearlos, y que siga la sección «El trabajo del Implementador».

Si un Implementador necesita una decisión del Director, te la pasa: tú se la preguntas al Director y la escribes también en la sección «Preguntas» del plan principal, para que no se pierda si la sesión se reinicia. Esa etapa espera la respuesta, y las demás siguen. Si te avisa que el proyecto todavía no tiene registros de la aplicación, pásale el aviso al Director. Si un Implementador te entrega hallazgos sin resolver del Revisor de Etapa, anótalos para la sección «Hallazgos sin resolver» del resumen, y su etapa sigue igual a la revisión integrada. Si el Director te escribe en medio del paso para detener o dirigir algo, avísales a los Implementadores que corresponda.

Si alguna etapa tiene una aplicación de escritorio, puedes pedir permisos de Computer Use para ver su funcionamiento.

## 5. El trabajo del Implementador

En esta sección eres el Implementador de una etapa: la sigues en tu propia copia de trabajo, y el resto de este archivo es para el Líder.

1. Lee el plan principal, el plan de tu etapa, lo que necesites de `Bases` y lo que ellas citen de `Archivos/`, en la carpeta principal, porque tu copia de trabajo no trae `Archivos/`. Haz solo lo que pide el plan de tu etapa, y no cambies nada que no haga falta para cumplirlo. El plan principal es solo contexto, para que entiendas el paso y sus decisiones de negocio: lo que pide para otras etapas no lo haces. Si crees que necesitas tocar algo fuera de tu plan, detente y avísale al Líder.
2. Alista tu copia de trabajo con `npm run alistar`. Si falla, o si necesita algún paso a mano, avísale al Líder, con el mensaje del comando, en vez de resolverlo por tu cuenta. Nunca copies las claves.
3. Si tu etapa toca HTML o CSS y el proyecto usa USE Scribe, ábrelo como dice la habilidad `use-css`, pero desde la carpeta `USE Scribe` de tu copia de trabajo, y no desde la principal. Su `Settings.json` tiene rutas relativas, así que vigila las carpetas de tu copia de trabajo, y el `ledger.usecss` que lees es el de tu copia de trabajo. Puede correr al mismo tiempo que los demás, porque USE Scribe deja abrir una instancia por cada `Settings.json`.
4. Antes de programar, lee `<Trabajo Agéntico>/Habilidades/Implementar Software.md` y síguelo (diseño, linter, pruebas enfocadas, inspección con capturas, registros y cierre de procesos). Si tu etapa crea el Verificador, sigue `<Trabajo Agéntico>/Habilidades/Verificador.md`, y si crea los comandos de las copias de trabajo, `<Trabajo Agéntico>/Habilidades/Copias de Trabajo.md`. Si el proyecto todavía no tiene registros de la aplicación, avísale al Líder.
5. Cuando la etapa esté lista, corre el Verificador ligero en tu copia de trabajo, hasta que pase. Si sigue fallando después de 10 vueltas, detente y avísale al Líder. Nunca cambies los archivos protegidos.
6. Confirma tus cambios en tu rama.
7. Llama al Revisor de Etapa, desde tu copia de trabajo, como dice `<Trabajo Agéntico>/Habilidades/Llamar a Revisores.md` (sigue también «Hallazgos y correcciones» para tratar los hallazgos y hacer las correcciones). En el pedido van el plan principal, el plan de tu etapa y tus cambios contra la rama de integración, sacados con `git diff paso/nombre-paso-corto...HEAD`, y sus respuestas van en `Historial/AAAA-MM-DD Paso - Nombre corto del paso/Revisiones/nombre-etapa/` de la carpeta principal. Si haces correcciones, vuelve a pasar el Verificador ligero y confirma. Tu techo de vueltas es el que te dio el Líder: si al cerrar el ciclo todavía queda algo bloqueante pendiente, no te detienes, y lo entregas como hallazgos sin resolver.
8. Cuando cierres el ciclo con el Revisor de Etapa, cierra lo que iniciaste (como dice `Implementar Software.md`) y entrégale al Líder un resumen corto: qué hiciste, cuántas vueltas diste con el Revisor de Etapa y por qué te devolvió, las sugerencias por decidir, los hallazgos sin resolver, si quedaron, lo que viste de paso, que ya venía de antes, y tus aprendizajes.

Si necesitas una decisión del Director, pásasela al Líder y espera su respuesta.

## 6. La revisión integrada

Cuando un Implementador entregue su etapa:

1. Compara con `git diff` los archivos protegidos de la etapa contra los de la rama de integración, porque si un Implementador cambió una prueba para que pasara, el Verificador de su copia de trabajo pasaría haciendo trampa. Si alteró alguno (salvo el Verificador recién creado por el plan de la etapa), reversa ese cambio, detén el paso y avísale al Director, porque es algo raro que necesita su atención.
2. Si no hubo ninguna alteración indebida, corre el Verificador ligero en la copia de trabajo de la etapa.
3. Si `PruebasGemelas` está activada, escribe, sin mirar el código de la etapa, una gemela de cada prueba de aceptación que cubre la etapa y que se pueda repetir con otros datos del mismo tipo. Por ejemplo, si la prueba le aplica un cupón del 10 % a una compra de 100 000 pesos, la gemela le aplica uno del 15 % a una de 80 000. Además, si el criterio dice qué pasa en sus bordes, como un cupón del 0 % o del 100 %, escribe una gemela más por cada borde, porque ahí es donde más se queda corto el código. Lo que se repite por cada borde es solo esa prueba, y no su archivo completo. Córrelas en la copia de trabajo de la etapa, sin confirmarlas. Si alguna falla y la gemela está bien hecha, el código hizo trampa o se quedó corto: arréglalo como dice «Los arreglos». Borra las pruebas gemelas antes de fusionar la etapa.
4. Llama al Revisor de Puerta, desde la copia de trabajo de la etapa. En el pedido van el plan principal, el plan de la etapa y sus cambios contra la rama de integración.
5. Si la parada `RevisarCadaEtapa` está activada, muéstrale al Director un resumen corto de la etapa: qué hizo, cómo le fue con el Revisor de Puerta y, si tiene interfaz, sus capturas. Espera su aprobación. Si pide cambios, hazlos como dice «Los arreglos», más abajo, y vuelven a pasar por el Verificador ligero y por el Revisor de Puerta.
6. Cuando termine la puerta (y la aprobación del Director, si la parada está activada), fusiona la etapa en la rama de integración, en su copia de trabajo, y resuelve los conflictos. Después de cada fusión, corre el Verificador ligero en la copia de trabajo de integración, para saber enseguida qué fusión dañó algo.

Cuando todos los Implementadores hayan entregado y todas las etapas estén fusionadas:

1. Corre el Verificador completo en la copia de trabajo de integración, con las pruebas de aceptación.
2. Llama al Revisor Final, desde la copia de trabajo de integración. En el pedido van todos los cambios del paso contra la rama principal, sacados con `git diff` de la rama principal a la de integración, sin el plan ni los criterios, para que revise a ciegas.
3. Descarta sin discutir con el revisor (porque no conoce el plan) lo que reporte que sea una decisión a propósito del plan.

Con el Verificador, el Revisor de Puerta y el Revisor Final:

- **Los arreglos:** Si algo no pasa o haces una corrección que pidió un revisor, lo arreglas tú, sin devolvérselo al Implementador, en la copia de trabajo donde se encontró: la de la etapa, en la puerta, o la de integración, después de fusionar. Cada arreglo vuelve a pasar por el Verificador ligero, o por el completo si lo que falló fue el completo.
- **El techo:** El de cada revisor está en las preferencias, en `RevisorPuerta` y `RevisorFinal`. La excepción es el Verificador: si sigue fallando después de 3 vueltas, detente y avísale al Director, porque el código no pasa.

## 7. El final

Cuando el Verificador pase y terminen las revisiones, sigue la habilidad `limpiar-pruebas`, en `<Trabajo Agéntico>/Habilidades/limpiar-pruebas/SKILL.md`, en la copia de trabajo de integración, y confirma la limpieza en la rama de integración. Si la limpieza te devuelve una falla del Verificador completo que no viene de ella, arréglala como dice «Los arreglos» de la revisión integrada.

Después, escribe el resumen y la fila de `Historial/Métricas.csv`, como dice `<Trabajo Agéntico>/Habilidades/Escribir el Resumen.md`.

Con el resumen, deja en la carpeta del paso `Vista del Código.html`, una vista solo para el Director, para que entienda la parte del código que cambió antes de revisar los cambios. Lleva dos dibujos en Mermaid, que la página dibuja sola al abrirse, sin coordenadas a mano. No se instala nada: la página carga Mermaid de internet, con una línea como `<script src="https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.min.js"></script>`, en una versión fija:

- **Dónde está cada cosa:** Las piezas que cambiaron y quién llama a quién, en un diagrama de flujo con grupos, de unas 12 cajas como máximo y con un verbo en cada flecha. El color dice solo qué es nuevo, qué se movió sin cambiar y qué ya existía. Cada caja lleva pocas palabras, y lo que hace aparece en un panel al tocarla.
- **Qué decide el sistema:** Un diagrama de flujo clásico, con rombos para las decisiones, por cada regla de negocio nueva o cambiada: desde lo que llega hasta cada resultado posible, incluidos los errores.

Debajo de los dibujos va, en texto, lo que no cambió. En Mermaid, los textos con paréntesis, comas o dos puntos van entre comillas, porque si no, el dibujo no sale.

Al terminar, no repitas el resumen en el chat: dale al Director solo el enlace al resumen y a la vista del código, y dile los datos que agregaste a `Historial/Métricas.csv`.

Después viene la fusión, que haces tú y le reportas al Director junto con el enlace al resumen:

1. **Comprobar la rama principal:** Si la rama principal tiene otros cambios sin confirmar, no fusiones nada y avísale al Director. La carpeta de este paso y su fila en `Historial/Métricas.csv` están sin confirmar en la carpeta principal y no impiden la fusión: quedarán sin preparar junto con los cambios fusionados para que el Director los confirme juntos.
2. **Traer los cambios sin prepararlos ni confirmarlos:** Fusiona la rama de integración (`paso/nombre-paso-corto`) en la rama principal con `merge --squash` (sin el historial de la rama) y luego haz `reset`, para sacar los cambios del área de preparación sin tocar los archivos.
3. **Instalar y verificar:** Instala en la carpeta principal las dependencias que haya cambiado el paso y corre ahí el Verificador completo. Si falla, avísale al Director antes de que confirme.
4. **Si el Director pide correcciones después de la fusión:** Hazlas en la carpeta principal, vuelve a correr ahí el Verificador completo y vuelve a llamar al Revisor Final.

## 8. La retroalimentación y el cierre

- **La retroalimentación:** El Director te cuenta lo que hay que ajustar para la próxima vez. Propón los cambios al Verificador, al linter, a las bases o al `AGENTS.md` del proyecto. El Director decide qué se agrega. Lo que toque el diseño entra por `incluir-idea`.
- **Las bases:** Revisa que las bases sigan describiendo lo que hace el código. Si hay que corregirlas, sugiérele al Director usar `incluir-idea`.
- **El registro del paso:** Cierra el paso como dice «Cerrar un paso», en `<Trabajo Agéntico>/Habilidades/Gestión de Pasos.md`. Si le queda un criterio que confirma una persona, el paso se queda abierto.
- **Lo temporal:** Cuando el Director confirme los cambios en la rama principal, cierra lo que quede abierto en las copias de trabajo y bórralas junto con sus ramas, las de las etapas y la de integración, con `git worktree remove --force` y `git branch -D`, y borra `Temporal/nombre-paso-corto/` si quedó vacía.
