# Gestión de Ideas

El Director elige el destino de la idea después de conversar con la IA. Las ideas propuestas y las aprobadas se guardan con la prioridad que elija: alta, media o baja. Si al guardarla falta la prioridad, pregúntasela.

## Guardar una idea propuesta

Describe la propuesta en `Ideas Propuestas.md` con el contexto que el Director necesitará para retomarla. Si mencionó una duda, anótala. Incluye las opciones que siguen abiertas y los datos o argumentos que ayuden a elegir, cuando los haya.

Si la idea ya figura allí, actualiza esa misma entrada con los cambios que indique el Director. Guardar una idea nueva en este archivo no cambia nada más en las bases: no genera una decisión, ni una referencia en el documento dueño, ni una entrada en el Glosario.

## Aprobar una idea

Cuando el Director aprueba una idea, guárdala en `Ideas Aprobadas.md`. Escribe la especificación en presente, como si la idea ya estuviera realizada. Antes de guardarla, reléela como la leerá quien consulte el documento dueño sin conocer la conversación. Aplica el mismo criterio cuando la escribas directamente en ese documento.

- Describe cómo queda lo aprobado. Quita las comparaciones con la versión anterior y con alternativas que el Director nunca eligió.
- Conserva las medidas, fórmulas y condiciones que definen el resultado. Omite las mediciones, los cálculos y las pruebas que solo sirvieron para elegirlo.
- Omite lo que ya dicen las bases, los recordatorios de lo que sigue igual y las observaciones que no cambian el resultado.
- Si el Director dio una razón para elegir esa solución, recógela en una frase.
- Si hace falta una aclaración temporal para realizar la idea que no debe quedar en el documento definitivo (por ejemplo, comentarios sobre el estado anterior o instrucciones de migración), escríbela al final en un bloque de cita con `> **Solo para realizar esta idea:** ...`.

En la entrada de `Ideas Aprobadas.md`, anota también por qué puede esperar y en qué documento dueño y sección va a quedar. Incluye solo las preguntas que quedaron abiertas en la conversación. Lo aprobado forma parte del diseño y el proyecto puede funcionar mientras espera su realización.

Registra en `Decisiones.md` lo que la idea decide, como dice `Gestión de Decisiones.md`. En el documento dueño deja una sola referencia, como "Ver la idea aprobada «Nombre corto» en `Ideas Aprobadas.md`".

Si lo aprobado ya está hecho, como lo que encuentra `/auditar-trabajo-vs-bases`, o si escribirlo en las bases es todo lo que pide la idea, escríbelo de una vez en su documento dueño, sin pasar por `Ideas Aprobadas.md`.

Si venía de `Ideas Propuestas.md`, retira su entrada de ese archivo. Si el Director aprueba una idea antes descartada, retira la entrada de `Ideas Descartadas.md` y actualiza la decisión anterior como dice `Gestión de Decisiones.md`.

## Cambiar prioridad

Si el Director solo cambia la prioridad, mueve la entrada a la sección correspondiente del mismo archivo. En `Ideas Propuestas.md`, la prioridad indica cuándo retomar la idea. En `Ideas Aprobadas.md`, ayuda a elegir cuál abordar primero.

## Cuándo sale una idea de Ideas Aprobadas

Trasladar una idea es moverla a su documento dueño:

- En el documento dueño se sustituye la referencia por la especificación de la entrada, con los ajustes que pida su lugar en el documento, y sin trasladar los bloques `> **Solo para realizar esta idea:** ...`.
- Los demás documentos de las bases enlazan el documento dueño en vez de repetir la especificación.
- Se retira la entrada de `Ideas Aprobadas.md`.
- La decisión escrita cuando se aprobó la idea se conserva sin cambios en `Decisiones.md`, y no se agrega una decisión nueva por el traslado.

Si solo sale una parte de la idea, como cuando solo esa parte entra a un paso, se traslada esa parte, la entrada se queda en `Ideas Aprobadas.md` con lo que falta, y el documento dueño conserva, junto a lo trasladado, la referencia a la parte pendiente.

### Convertirla en paso

Cuando a una idea aprobada ya le toca y conviene hacerla como paso, por su tamaño o porque va junto con otras ideas o tareas, el Director la convierte en uno o más pasos con `/crear-paso`, o la suma a un paso que ya está en la cola. `/crear-paso` escribe los pasos en `Pasos Pendientes.md`, con su aprobación, y traslada la idea a su documento dueño.

### Realizarla

Cuando el Director pide realizarla, como con `/realizar-cambio` o `/realizar-ajuste` en el software, la idea permanece en `Ideas Aprobadas.md` mientras se realiza. Si la idea tiene preguntas abiertas, choca con las bases actuales o al realizarla hace falta cambiar lo aprobado, detente sin tocar el trabajo y resuélvelo con el Director siguiendo `/incluir-idea` en esa misma sesión. Solo sigue si él aprueba realizarla ahora y todavía cabe en esa vía. Cuando la idea ya está realizada, haz el traslado, comprueba las citas como dice «Comprobar las citas», en `./Gestión de Bases.md`, y presenta las bases junto con el trabajo al Director.

### Reconsiderarla

Si el Director vuelve a poner en duda la aprobación de la idea, mueve la idea de `Ideas Aprobadas.md` a `Ideas Propuestas.md` con la duda que quiere resolver y la prioridad para retomarla. Retira la referencia del documento dueño y actualiza la aprobación anterior como dice `Gestión de Decisiones.md`, para que deje de figurar como vigente.

## Descartar una idea

Cuando el Director descarta una idea después de discutirla a fondo, anota la entrada con el motivo completo en `Ideas Descartadas.md`, citando el número de la decisión, y registra la decisión de forma breve en `Decisiones.md`, como dice `Gestión de Decisiones.md`, enlazando a esa entrada sin repetir el argumento completo, aunque la idea nunca se haya aprobado. En ninguno de los dos archivos van ideas menores, lo que se rechazó sin mayor discusión ni las alternativas que solo propuso la IA o que se mencionaron de pasada. Si el Director aprueba otra idea en su lugar, sigue la sección «Aprobar una idea».

- Si estaba en `Ideas Propuestas.md`, retira su entrada al descartarla.
- Si estaba aprobada, retira la entrada de `Ideas Aprobadas.md` y las referencias que apuntaban a ella. Actualiza la aprobación anterior como dice `Gestión de Decisiones.md`.
- Si ya estaba especificada, retira lo descartado del documento dueño y de los documentos que lo enlazan, y actualiza la decisión anterior.
