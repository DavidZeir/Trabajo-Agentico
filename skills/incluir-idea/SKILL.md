---
name: incluir-idea
description: Incluye una idea nueva en las bases del proyecto, o quita algo del plan. Antes de escribir, revisa si se repite, si choca con lo decidido o con lo ya descartado y qué huecos de lógica deja, y propone la versión más simple que funciona. Úsala cuando el Director quiera agregar una idea al plan o quitar algo de él, o guardar una propuesta para decidirla después.
argument-hint: [la idea]
---

> **Activación implícita:** Si el Director no te invocó explícitamente (con `/incluir-idea`, `/trabajo-agentico:incluir-idea`, `$trabajo-agentico:incluir-idea`, `$incluir-idea` o desde `/skills`), comprueba primero que el proyecto actual esté conectado (tiene la sección `## Trabajo Agéntico` en el `AGENTS.md` actual o en el de la raíz del proyecto al que remite un subproyecto). Si no está conectado, detente aquí sin cargar el núcleo ni iniciar ninguna configuración.

> **Núcleo de Trabajo Agéntico:** Si todavía no cargaste el núcleo en esta sesión (o vienes de una compactación), lee primero `../trabajo-agentico/SKILL.md` respecto a la carpeta de este `SKILL.md`. Resuelve las rutas relativas a recursos del paquete (`../../Comunes/...`, `../../Programas/...`, `../../Plantillas/...`, `../...`, `./...`) respecto al archivo del paquete que las contiene (las rutas del proyecto como `Bases/`, `Archivos/` y `Temporal/` parten siempre de la raíz del proyecto), e invoca cada `Programas/*.mjs` por su ruta absoluta entre comillas desde la raíz del proyecto.

# Incluir una idea

Idea: $ARGUMENTS

Si no viene nada, pregunta qué idea incluir.

Al recibir una idea, no des por hecho ni preguntes de entrada dónde guardarla ni qué prioridad darle. Primero revisa las bases y coméntale al Director lo que encuentres.

Quitar algo del plan también es una idea, y pasa por este mismo proceso.

## 1. Leer antes de opinar

- Las bases están en la carpeta `Bases`, en la raíz del proyecto. Si no existe, detente y avísale al Director.
- Lee su índice (normalmente `Índice.md`): cuál es el documento dueño de cada tema y dónde va cada cosa.
- Lee los documentos relacionados con la idea, y también `Decisiones.md`, `Ideas Aprobadas.md`, `Ideas Propuestas.md`, `Tareas Pendientes.md`, `Ideas Descartadas.md` y `Glosario.md` si existen.
- Busca las palabras clave de la idea en todos los `.md` de `Bases`, para encontrar lo relacionado que esté en otra parte.
- Si la idea es de un subproyecto, se escribe en su carpeta y su documento dueño también es de su carpeta: si cambia un documento de arriba, es una idea de arriba, y va en las ideas de arriba. Si contradice las bases de arriba, también cuenta en «Choca con lo decidido».

## 2. Analizar y preguntar

No hagas ningún cambio todavía. Responde corto, y solo con lo que aplique:

- **¿Idea o tarea?:** Si no cambia el plan, porque es arreglar algo que las bases ya piden, resolver una deuda técnica o un mantenimiento, no es una idea sino una tarea, y lo demás de esta lista no aplica. Si es puntual, propón una prioridad alta, media o baja según lo que afecte y cuánto pueda esperar. Si debe repetirse, propón guardarla en «Periódicas».
- **Ya existe:** Si la idea o parte de ella ya está escrita, indica dónde.
- **Choca con lo decidido:** Qué regla o decisión contradice (D-n, documento y sección).
- **Ya se descartó:** Si está en Ideas Descartadas, y qué razón nueva haría falta para reabrirla.
- **Huecos:** Busca contradicciones en la propia idea y pon a prueba lo que da por sentado. Señala los riesgos y las consecuencias para el resto del proyecto que el Director no haya contemplado al plantear la idea y que deba conocer para decidir. Si encuentras un problema de fondo, explica con un ejemplo concreto qué podría salir mal.
  - Haz preguntas concretas sobre lo que falta definir para realizar la idea, como la lógica de negocio, la arquitectura o la elección de una solución técnica o un proveedor de servicios cuando no sea obvia. Deja al implementador los detalles técnicos que pueda decidir por su cuenta.
- **¿Vale lo que cuesta?:** Si te parece que la idea aporta poco valor para lo que cuesta construirla, mantenerla o revertirla si resulta equivocada, no la aceptes en silencio. Hazle al Director preguntas sobre lo que concretamente no te cuadra de esta idea: el costo que ves y el beneficio que no encuentras. Pregunta para entender por qué la quiere y para qué público. No es para convencerlo, porque puede saber algo que no está en las bases: con sus respuestas, o se aclara el valor, o él mismo ve el costo. Si con sus respuestas él decide seguir, sigue incluyéndola sin volver a discutirla.
- **La versión más simple que funciona:** Haz la propuesta mínima que funciona sin complejidad innecesaria. Critica la idea del Director si esta incorpora complejidad innecesaria.
- **Dónde va:** El documento dueño y la sección, y lo que cambiaría en el Glosario, en Decisiones o en `Pasos Pendientes.md`. Ten presente que `Justificación.md` es solo para el propósito y las razones generales del proyecto, no para guardar cómo funciona el producto, cómo se opera o cómo se usa una tecnología. Propón crear un documento dueño nuevo (indicando el nombre sugerido y su fila en `Índice.md`) siempre que ocurra cualquiera de estas tres cosas:
  - Aparece un tema nuevo con peso propio que todavía no tiene documento dueño en `Índice.md` (por ejemplo, tecnología, arquitectura, operación o reglas del producto).
  - Meter la idea en un archivo existente obligaría a forzar el propósito de ese archivo.
  - Una sección dentro de un documento existente ya creció tanto que conviene separarla en su propio archivo.
- **Pasos pendientes:** Si la idea crea un paso o cambia uno pendiente, no lo escribas aquí: cuando esté aprobada, el paso se escribe o se corrige con `/crear-paso`.
- **¿Conviene incluirla en los pasos pendientes?:** Revisa los pasos pendientes. ¿Alguno necesita esta idea para poder completarse? Si se deja la idea para después, ¿se tendría que modificar algo que se va a construir en esos pasos previos? Si es así, explica qué habría que cambiar. Si encaja en un paso que ya está en la cola, porque toca lo mismo o sale mejor junto, propón que, una vez aprobada, se sume a ese paso con `/crear-paso`. Si no encaja, pero ya le toca y conviene hacerla como paso, por su tamaño o porque va junto con otras ideas o tareas, propón que se convierta en paso con `/crear-paso`. Si no, se queda en `Ideas Aprobadas.md`, con su prioridad. Explica por qué.

Si es una tarea, el Director decide la clasificación a partir de tu propuesta. Si es periódica, sugiere una frecuencia cuando tengas motivos para hacerlo.

Si es una idea, cierra tu retroalimentación preguntando «¿Quieres que sea una idea aprobada o una idea propuesta pendiente por decidir? ¿Con qué prioridad?». Las ideas que se guardan en `Ideas Propuestas.md` o en `Ideas Aprobadas.md` llevan prioridad alta, media o baja. El Director puede decidir en ese momento, cambiar lo que había sugerido o seguir conversando. Si quiere seguir, continúa afinando la idea con él y espera su decisión antes de escribir en las bases. Antes de registrar una idea como aprobada, resuelve con el Director las contradicciones, las repeticiones, lo ya descartado y los huecos de lógica de fondo (una idea aprobada sí puede conservar preguntas abiertas ya identificadas, y una por decidir, la duda que se quiere retomar).

## 3. Escribir

- Si el Director aceptó un documento nuevo, agrégalo al índice como documento dueño de su tema.
- Para guardar una propuesta por decidir, aprobarla, cambiar su prioridad, reconsiderarla o descartarla, sigue la sección correspondiente de `../../Comunes/Gestión de Ideas.md`.
- Un concepto nuevo importante que no sea obvio va al Glosario.
- Guarda cada tarea como dice `../../Comunes/Gestión de Tareas.md`.
- Usa los nombres del Glosario y el estilo de los documentos: lenguaje humano, concreto y corto.

## 4. Cerrar

- Busca otra vez las palabras clave en todos los documentos de `Bases`, y corrige lo que haya quedado contradicho o desactualizado.
- Comprueba las citas de las bases, como dice «Comprobar las citas», en `../../Comunes/Gestión de Bases.md`.
- Resume en pocas líneas qué cambió y en qué archivos.
