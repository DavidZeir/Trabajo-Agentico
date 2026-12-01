---
name: revisar-y-corregir
description: Revisa código con el Revisor Principal y corrige lo que encuentre, vuelta tras vuelta, hasta que no encuentre nada bloqueante o hasta el techo de vueltas. El alcance puede ser lo preparado, un archivo o una carpeta, o un tema, y no puede haber nada sin preparar, para que las correcciones y los posibles ajustes a las bases queden aparte. No prepara ni confirma nada. Úsala para el código que se hizo fuera de un paso o de un cambio. Solo la invoca el Director.
argument-hint: "[alcance: preparados, una ruta o un tema] [tope N, opcional]"
disable-model-invocation: true
---

# Revisar y corregir

Alcance: $ARGUMENTS

Revisas código con el Revisor Principal y corriges lo que encuentre, vuelta tras vuelta, hasta que no encuentre nada bloqueante o hasta el techo de vueltas. Sirve para el código que se hizo fuera de un paso o de un cambio, que no pasó por su propia revisión. El alcance que revisa es de código (las bases por sí solas se revisan con `revisar-bases`), aunque al cerrar también revisa las bases afectadas y las actualiza si se justifica.

Nunca prepares ni confirmes nada, y no toques lo que el Director ya preparó. Tus correcciones, junto con los ajustes a las bases si hubo, quedan sin preparar y aparte, para que él vea cuánto cambiaste sin que se mezcle con lo suyo.

## 1. Antes de empezar

1. Comprueba las preferencias del Director como dice `<Trabajo Agéntico>/Habilidades/Comprobar Preferencias.md`. Aquí cuentan tres: el modelo y el razonamiento del Líder, que son los de tu sesión, los del Revisor Principal y el techo de vueltas `RevisarYCorregir`. Si el alcance trae un tope, como «tope 3», ese vale solo para esta vez.
2. Comprueba que el proyecto tenga la carpeta `Bases`, en su raíz. Si falta, detente y avísale al Director.
3. Comprueba con `git status` que no haya nada sin preparar, ni cambios ni archivos nuevos fuera de git. Si hay algo, detente y pídele al Director que lo prepare. Así, al final, lo no preparado son solo tus correcciones y, si hubo, tus ajustes a las bases.
4. Saca lo que vas a revisar, según el alcance. Si no viene ninguno, es lo preparado:
   - **Lo preparado:** Con `git diff --cached`, que también muestra los archivos nuevos.
   - **Un archivo o una carpeta:** Su texto completo.
   - **Un tema, dicho en palabras:** Escoge los archivos que lo tratan, completos, y dile al Director cuáles son antes de llamar al revisor.

   Si lo que sale no tiene código, como unos documentos, detente y díselo al Director.
5. Escribe, en dos a cinco líneas, lo que se quiso lograr con ese código, sacado de la conversación o del mismo código. Es lo que el revisor recibe en vez de un plan. Si no lo tienes claro, pregúntaselo al Director.
6. Si el proyecto tiene Verificador, corre el ligero. Si ya falla, avísale al Director antes de seguir, porque esa falla no viene de lo que vas a corregir.

## 2. Las vueltas

1. Llama al Revisor Principal, con el papel de Revisor Puntual, desde la raíz del proyecto, como dice `<Trabajo Agéntico>/Habilidades/Llamar a Revisores.md`, usando `<Trabajo Agéntico>/Habilidades/Revisar Software.md` como archivo de revisión del área. En el pedido van lo que se quiso lograr y lo que vas a revisar.
2. Guarda cada respuesta en `Temporal/revisar-y-corregir/`, fuera de git.
3. Sigue «Hallazgos y correcciones» de `Llamar a Revisores.md` para tratar los hallazgos y hacer las correcciones.
4. Si hiciste correcciones y el proyecto tiene Verificador, corre el ligero hasta que pase. Si sigue fallando después de 10 vueltas, detente y avísale al Director.
5. Si el revisor no encontró nada bloqueante o ya llegaste al techo de vueltas, pasa a «3. El final».
6. Vuelve a llamarlo, repitiendo desde el punto 2. En el pedido van lo mismo de la primera vuelta, tus respuestas y, aparte, tus correcciones: `git diff`, que solo muestra lo que no está preparado, más el texto completo de los archivos nuevos que hayas creado.

## 3. El final

1. Si el proyecto tiene Verificador, corre el completo, hasta que pase, con el mismo techo de 10 vueltas. Si para que pase tienes que corregir algo más y todavía te quedan vueltas, vuelve a las vueltas con esas correcciones, para que el revisor también las vea. Si ya no te quedan, van al resumen como corregidas sin revisar.
2. **Las bases:** Revisa si lo que cambió (lo preparado más tus correcciones, o los archivos revisados si el alcance no fue lo preparado) afecta las bases, siguiendo «Actualizar las bases», en `<Trabajo Agéntico>/Habilidades/Gestión de Bases.md`. Si las actualizas, esos cambios quedan sin preparar junto con tus correcciones. Si hay choque o preguntas abiertas, repórtalo en el resumen final (con el documento, la decisión o la pregunta) y propón resolverlo con `/incluir-idea` antes de confirmar.
3. Borra `Temporal/revisar-y-corregir/`.
4. Dale al Director un resumen corto en el chat:
   - **Las vueltas:** Cuántas dio el revisor y qué bloqueantes corregiste en cada una, una línea por corrección.
   - **Lo que quedó sin resolver:** Lo bloqueante que seguía al llegar al techo, con por qué es bloqueante.
   - **Sugerencias por decidir:** Numeradas, para que el Director decida cuáles lleva a `realizar-cambio`.
   - **Lo que se vio de paso:** Los problemas anteriores y ajenos al trabajo, si los hubo.
   - **Las bases:** Si no hizo falta tocarlas, qué se actualizó en ellas, o qué choque o pregunta abierta quedó para resolver con `/incluir-idea`.
   - **El Verificador:** Si pasó el completo, y lo que corregiste para que pasara que quedó sin revisar. O si el proyecto no tiene Verificador.
