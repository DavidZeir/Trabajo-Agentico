---
name: revisar-y-corregir
description: "Revisa trabajo hecho fuera de un paso o de un cambio (código, bases, documentos, habilidades u otros archivos) con el Revisor Principal y corrige lo bloqueante vuelta tras vuelta hasta que no encuentre nada bloqueante o hasta el techo de vueltas. Acepta el parámetro opcional corregir: no para solo revisar sin editar nada. El alcance puede ser lo preparado, un archivo o una carpeta, o un tema. Cuando corrige, no puede haber nada sin preparar, para que las correcciones y los posibles ajustes a las bases queden aparte. No prepara ni confirma nada. Solo la invoca el Director."
argument-hint: "[alcance: preparados, una ruta o un tema] [corregir: si|no, opcional] [tope N, opcional]"
disable-model-invocation: true
---

> **Núcleo de Trabajo Agéntico:** Si todavía no cargaste el núcleo en esta sesión (o vienes de una compactación), lee primero `../trabajo-agentico/SKILL.md` respecto a la carpeta de este `SKILL.md`. Resuelve las rutas relativas a recursos del paquete (`../../Comunes/...`, `../../Programas/...`, `../../Plantillas/...`, `../...`, `./...`) respecto al archivo del paquete que las contiene (las rutas del proyecto como `Bases/`, `Archivos/` y `Temporal/` parten siempre de la raíz del proyecto), e invoca cada `Programas/*.mjs` por su ruta absoluta entre comillas desde la raíz del proyecto.

# Revisar y corregir

Pedido: $ARGUMENTS

Revisas trabajo hecho fuera de un paso o de un cambio (código, bases, documentos, habilidades u otros archivos) con el Revisor Principal.

Por defecto corrige lo bloqueante vuelta tras vuelta. Con `corregir: no`, solo entrega el veredicto del revisor sin editar nada. Para auditar en frío las bases completas existe `auditar-bases`, pero si el Director pide revisar cambios preparados o archivos concretos de `Bases` con `/revisar-y-corregir`, respeta el alcance y el modo pedidos. Cuando `corregir` es `si` y el proyecto tiene carpeta `Bases`, al cerrar también revisas las bases afectadas y las actualizas si se justifica.

Nunca prepares ni confirmes nada, y no toques lo que el Director ya preparó. Cuando `corregir` es `si`, tus correcciones, junto con los ajustes a las bases si hubo, quedan sin preparar y aparte, para que él vea cuánto cambiaste sin que se mezcle con lo suyo.

## 1. Antes de empezar

1. Comprueba las preferencias del Director como dice `../../Comunes/Comprobar Preferencias.md`. Aquí cuentan tres: el modelo y el razonamiento del Líder, que son los de tu sesión, los del Revisor Principal y el techo de vueltas `RevisarYCorregir`. Si el pedido trae un tope, como «tope 3», ese vale solo para esta vez.
2. Si `corregir` es `si`, comprueba con `git status` que no haya cambios ni archivos nuevos sin preparar. Si hay alguno, detente y pídele al Director que prepare lo que corresponda (nunca pidas preparar archivos de secretos). Así, al final, lo no preparado son solo tus correcciones y, si hubo, tus ajustes a las bases.
3. Saca lo que vas a revisar, según el alcance (respetando siempre la regla global de no leer ni enviar archivos de secretos. Si aparece uno en lo preparado, detente y avísale al Director sin leerlo). Si no viene alcance, es lo preparado:
   - **Lo preparado:** Con `git diff --cached`, que también muestra los archivos nuevos.
   - **Un archivo o una carpeta:** Su texto completo.
   - **Un tema, dicho en palabras:** Escoge los archivos que lo tratan, completos, y dile al Director cuáles son antes de llamar al revisor.
4. Escribe, en dos a cinco líneas, lo que se quiso lograr con ese trabajo, sacado de la conversación o de los mismos archivos. Es lo que el revisor recibe en vez de un plan. Si no lo tienes claro, pregúntaselo al Director.
5. Si el alcance incluye código y el proyecto tiene Verificador:
   - Corre el Verificador ligero, salvo que `corregir` sea `no` sobre lo preparado y haya cambios sin preparar en el árbol de trabajo (en ese caso, omítelo y avisa en el pedido y en el resumen que se revisa únicamente lo preparado y sin verificar).
   - Si falla y `corregir` es `si`, avísale al Director antes de seguir, porque esa falla no viene de lo que vas a corregir. Si `corregir` es `no`, incluye su resultado en el pedido al revisor y en el resumen final.

## 2. Las vueltas

1. Llama al Revisor Principal, con el papel de Revisor Puntual, desde la raíz del proyecto, como dice `../../Comunes/Llamar a Revisores.md`. Si el alcance incluye código, usa `../../Comunes/Revisar Software.md` como archivo de revisión del área; si no incluye código (como documentos, habilidades o configuraciones), envía solo `Revisores.md` y el contexto relevante del repositorio. En el pedido van lo que se quiso lograr y lo que vas a revisar.
2. Guarda cada respuesta en una subcarpeta propia de esta ejecución dentro de `Temporal/revisar-y-corregir/` (fuera de git).
3. Si `corregir` es `no`, no edites ningún archivo y pasa directo a «3. El final».
4. Sigue «Hallazgos y correcciones» de `Llamar a Revisores.md` para tratar los hallazgos y hacer las correcciones.
5. Si hiciste correcciones en código y el proyecto tiene Verificador, corre el ligero hasta que pase. Si sigue fallando después de 10 vueltas, detente y avísale al Director.
6. Al cerrar el ciclo con el revisor, pasa a «3. El final».
7. De lo contrario, vuelve a llamarlo, repitiendo desde el punto 1. En el pedido van lo mismo de la primera vuelta, tus respuestas y, aparte, tus correcciones: el `git diff` sin preparar más el texto completo de los archivos nuevos o ignorados por git que hayas cambiado.

## 3. El final

1. Si `corregir` es `si`, el alcance incluye código y el proyecto tiene Verificador, corre el completo, hasta que pase, con el mismo techo de 10 vueltas. Si para que pase tienes que corregir algo más y todavía te quedan vueltas, vuelve a las vueltas con esas correcciones, para que el revisor también las vea. Si ya no te quedan, van al resumen como corregidas sin revisar.
2. **Las bases:** Si `corregir` es `si` y el proyecto tiene carpeta `Bases` en su raíz, revisa si lo que cambió (lo preparado más tus correcciones, o los archivos revisados si el alcance no fue lo preparado) afecta las bases, siguiendo «Actualizar las bases», en `../../Comunes/Gestión de Bases.md`. Si las actualizas, esos cambios quedan sin preparar junto con tus correcciones. Si hay choque o preguntas abiertas, repórtalo en el resumen final (con el documento, la decisión o la pregunta) y propón resolverlo con `/incluir-idea` antes de confirmar.
3. Borra únicamente la subcarpeta temporal que creó esta ejecución dentro de `Temporal/revisar-y-corregir/` (y `Temporal/revisar-y-corregir/` si quedó vacía).
4. Dale al Director un resumen corto en el chat:
   - **Las vueltas:** Cuántas dio el revisor y, si `corregir` fue `si`, qué bloqueantes corregiste en cada una, una línea por corrección (si `corregir` fue `no`, lista los bloqueantes encontrados sin editar nada).
   - **Lo que quedó sin resolver:** Lo bloqueante que quedó al cerrar el ciclo, con por qué es bloqueante (si aplica).
   - **Sugerencias por decidir:** Numeradas, para que el Director decida cuáles lleva a `realizar-cambio` o atiende aparte.
   - **Lo que se vio de paso:** Los problemas anteriores y ajenos al trabajo, si los hubo.
   - **Las bases:** Si el proyecto tiene `Bases` y `corregir` fue `si`, si no hizo falta tocarlas, qué se actualizó en ellas, o qué choque o pregunta abierta quedó para resolver con `/incluir-idea`.
   - **El Verificador:** Si aplicó código, qué modo se corrió (ligero o completo), si pasó o qué falló, y lo que corregiste para que pasara que quedó sin revisar (o si quedó sin verificar por haber cambios sin preparar, o si el proyecto no tiene Verificador).
