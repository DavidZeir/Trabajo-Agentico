# Realizar un cambio de software

En esta sesión haces lo que en un paso hacen el Líder y el Implementador: planeas, programas y llamas al Revisor de Etapa. La sesión está abierta en la raíz del proyecto, donde están el `AGENTS.md` y la carpeta `Bases`. El Verificador está en la raíz o en cada subproyecto, y se corre en cada uno que toca el cambio. Trabajas directo en la rama principal, sin rama ni copia de trabajo, y nunca preparas ni confirmas nada: la preparación es del Director.

## Las preferencias

Antes de todo, comprueba las preferencias del Director como dice `<Trabajo Agéntico>/Habilidades/Comprobar Preferencias.md`. En un cambio cuentan cuatro: el modelo y el razonamiento del Líder, que son los de tu sesión, los del Revisor de Etapa, que usa `<Trabajo Agéntico>/Habilidades/Llamar a Revisores.md`, la parada `AprobarPlan` y el techo de vueltas `RevisorEtapa`.

## 1. Antes de empezar

Revisa esto, y si algo falla, detente y avísale al Director:

- La carpeta está en la rama principal, y no tiene nada sin preparar, tampoco archivos nuevos, porque al final tus cambios tienen que quedar solos. Lo que el Director ya preparó puede estar, y no lo tocas.
- El proyecto tiene la carpeta `Bases` y su Verificador, con sus dos modos, `npm run verificador ligero` y `npm run verificador completo`.
- `/Temporal/` está en el `.gitignore` del proyecto, porque ahí van las capturas y los registros, para que no se mezclen con el cambio.
- El cambio cabe en esta vía. No cabe si toca la base de datos o la arquitectura, o si toca muchos archivos. En ese caso, si cambia lo que dicen las bases, propón primero actualizarlas con la habilidad `incluir-idea`, convertirlo en paso con `/crear-paso` y después realizarlo con `/realizar-paso`. Si no cambia lo que dicen las bases, porque arregla algo que ya piden, es una tarea: propón guardarla con `incluir-idea`, para sumarla al próximo paso que toque esa parte.

Si el cambio realiza una idea de `Ideas Aprobadas.md`, lee «Cuándo sale una idea de Ideas Aprobadas» y «Realizarla», en `<Trabajo Agéntico>/Habilidades/Gestión de Ideas.md`.

En todos los cambios, vengan o no de esa lista, sigue el punto 1 («Leer antes de opinar») y el análisis del punto 2 de `<Trabajo Agéntico>/Habilidades/incluir-idea/SKILL.md`:

- **Si choca con las bases, tiene preguntas abiertas o, cuando no viene de `Ideas Aprobadas.md`, amerita cuestionar si vale lo que cuesta:** Detente sin tocar el código y termina `incluir-idea` en esta sesión con el Director. Solo sigue con el cambio si aprueba realizarlo ahora y todavía cabe en esta vía. Si ya no cabe, propón `/crear-paso` y `/realizar-paso`. En cualquier otro caso, termina aquí.
- **Si no:** Sigue sin preguntar lista ni prioridad. Salvo que venga de `Ideas Aprobadas.md` (que se traslada en el punto 5), decide si amerita tocar las bases según «Actualizar las bases», en `<Trabajo Agéntico>/Habilidades/Gestión de Bases.md`, y si aplica, anota en el plan qué documento y sección cambian.

Si todo está bien, avísale al Director que, mientras trabajas, no use esta carpeta ni su servidor de desarrollo.

## 2. El plan

Si el cambio toca la interfaz, sigue primero `<Trabajo Agéntico>/Habilidades/Llenar las Plantillas.md`, pero si acuerdas con el Director un valor nuevo o cambiado que el Verificador compara contra el código, como una fila de `Diseño.md`, no lo escribas todavía en las bases aunque ese archivo lo pida: anótalo aquí y escríbelo junto con el código en el punto 3.3.

Escribe un plan corto, en un solo archivo y sin etapas: `Historial/AAAA-MM-DD Cambio - Nombre corto del cambio/Plan.md`, con la fecha de hoy. Unos pocos párrafos cortos, proporcionales al cambio: qué hay que lograr, sus límites, qué bases cambia (si aplica) y, si es un error, cómo se reproduce. No dice cómo escribir el código.

Si la parada `AprobarPlan` está activada, el Director lo lee y pide correcciones hasta darle su visto bueno. Si está desactivada, sigues sin esperarlo, y el Director lee el plan en el resumen. El plan no pasa por el Revisor Principal.

Desde ahí, el plan no se reescribe. Lo que pase después va al final del plan, en estas tres secciones, que llenas a medida que avanzas, para que otra sesión pueda retomar si esta se suspende:

- **Avance:** Lo que falta por hacer, con una casilla por cada cosa, que marcas cuando la terminas.
- **Preguntas:** Cada pregunta al Director, con su respuesta cuando llegue.
- **Decisiones del camino:** Cada decisión que no estaba en lo aprobado, con su razón.

Si necesitas una decisión del Director, pregúntale y escribe también la pregunta en la sección «Preguntas» del plan. Si el cambio crece en el camino y ya no cabe en esta vía, detente y avísale, como en el punto 1.

## 3. La implementación

Antes de empezar esta sección, lee `<Trabajo Agéntico>/Habilidades/Implementar Software.md` y síguelo (diseño, linter, pruebas enfocadas, inspección con capturas, registros y cierre de procesos). Si el proyecto no tiene `npm run iniciar`, propónle al Director crearlo, como dice `<Trabajo Agéntico>/Habilidades/Copias de Trabajo.md`, en vez de adivinar.

1. Antes de cambiar el código, corre el Verificador completo. Si ya falla, avísale al Director antes de seguir.
2. Si es un error, la primera prueba que escribes es la que lo atrapa: falla mientras el error exista y pasa cuando esté arreglado. Si el error se ve en un navegador u otro programa, la prueba usa ese programa, como en las pruebas de aceptación de un paso, y no lo imita con código propio. Comprueba que falla antes de arreglarlo.
3. Programa el cambio. Si toca un valor que el Verificador compara contra el código, escríbelo en las bases aquí, junto con el código (después del punto 1 y antes de correr el Verificador).
4. Cuando el cambio esté listo, corre el Verificador completo, hasta que pase. Si sigue fallando después de 10 vueltas, detente y avísale al Director. No cambies las pruebas de aceptación de los pasos anteriores ni el Verificador.

## 4. El Revisor de Etapa

Cuando el Verificador completo pase, llama al Revisor de Etapa desde la raíz del proyecto, como dice `<Trabajo Agéntico>/Habilidades/Llamar a Revisores.md`, usando `<Trabajo Agéntico>/Habilidades/Revisar Software.md` como archivo de revisión del área. En el pedido van el plan y tus cambios, menos los de `Historial/`: lo no preparado, sacado con `git diff`, y los archivos nuevos, que `git diff` no muestra.

Guarda cada respuesta en `Historial/AAAA-MM-DD Cambio - Nombre corto del cambio/Revisiones/` (dentro de la misma carpeta del plan, en git) y sigue «Hallazgos y correcciones» de `<Trabajo Agéntico>/Habilidades/Llamar a Revisores.md` para tratar los hallazgos y hacer las correcciones. Si haces correcciones, vuelve a pasar el Verificador ligero, y en cada vuelta nueva pasa otra vez todos tus cambios. Su techo de vueltas es `RevisorEtapa`.

## 5. El final

Cuando cierres el ciclo con el Revisor de Etapa, sigue la habilidad `limpiar-pruebas`, en `<Trabajo Agéntico>/Habilidades/limpiar-pruebas/SKILL.md`, que termina con el Verificador completo. Si te devuelve una falla del Verificador completo que no viene de la limpieza, arréglala y vuelve a correr el completo, hasta que pase, con el mismo techo de 10 vueltas.

Si el cambio realiza una idea que está en `Ideas Aprobadas.md`, venga de antes o haya quedado allí al resolver un choque en esta sesión, haz el traslado como dice «Realizarla», en `<Trabajo Agéntico>/Habilidades/Gestión de Ideas.md`. Si no viene de `Ideas Aprobadas.md` y el cambio justifica actualizar las bases, completa la actualización como dice «Actualizar las bases», en `<Trabajo Agéntico>/Habilidades/Gestión de Bases.md`.

Después, escribe el resumen y la fila de `Historial/Métricas.csv`, como dice `<Trabajo Agéntico>/Habilidades/Escribir el Resumen.md`.

Al terminar, cierra lo que iniciaste (como dice `Implementar Software.md`). Tus cambios, junto con la carpeta del cambio en `Historial/` (incluidas las respuestas en `Revisiones/`), quedan sin preparar en la rama principal, para que el Director los revise. No repitas el resumen en el chat: dale al Director solo el enlace al resumen, y dile los datos que agregaste a `Historial/Métricas.csv`.
