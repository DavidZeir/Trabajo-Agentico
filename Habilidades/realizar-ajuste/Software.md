# Realizar un ajuste de software

El Director escogió esta vía (o pidió un cambio de código en conversación normal) porque el trabajo parece un ajuste, así que no lleva casi nada de lo de un cambio: ni plan, ni pruebas nuevas, ni revisor, ni resumen, y del Verificador, solo el ligero. Lo tuyo es hacerlo, y detenerte solo si resulta más grande o más delicado de lo que parecía. La sesión está abierta en la raíz del proyecto, y trabajas directo en la rama principal. Nunca preparas ni confirmas nada: la preparación es del Director.

Si esta habilidad se activó de manera implícita (porque el Director pidió cambiar código sin invocar otra habilidad), avísale al empezar en una frase corta, como «Lo haré con `/realizar-ajuste`, sobre tus cambios actuales.».

## 1. Antes de empezar

Comprueba que la carpeta esté en la rama principal. Lo que el Director ya preparó puede estar, y no lo tocas. Si `exigir-limpio` es `si`, comprueba también que no haya nada sin preparar, tampoco archivos nuevos, porque al final tu ajuste debe quedar solo. Si es `no`, puedes trabajar sobre cambios sin preparar, sin tocar ni alterar nada ajeno a este ajuste. Si algo falla, detente y avísale.

Si el ajuste realiza una idea de `Ideas Aprobadas.md`, lee ahora «Cuándo sale una idea de Ideas Aprobadas» y su apartado «Realizarla», en `<Trabajo Agéntico>/Habilidades/Gestión de Ideas.md`, y síguelos: dicen qué revisar antes de empezar y cómo actualizar las bases al terminar.

## 2. La frontera

Un ajuste es pequeño y se comprueba con solo mirarlo. No lo limites por su tipo: puede ser un texto, un estilo, un valor, un nombre o unas pocas líneas de código. No investigues de más para saber si cabe: basta con lo que veas al hacerlo. Si ves que una prueba comprueba lo que vas a cambiar, pregúntale al Director si la cambias también.

Si el trabajo no cabe en esta vía, detente sin cambiar nada, dile al Director por qué y propón la vía que le toca. Si crece en el camino, detente igual y avísale:

- **`/realizar-cambio`:** Si hace falta una prueba nueva, si toca la seguridad o si es un cambio mediano, por ejemplo con lógica nueva repartida en varios archivos.
- **`/incluir-idea`:** Si toca la base de datos o la arquitectura, o si es un cambio grande, por ejemplo uno que agrega una nueva característica completa. Desde ahí se decide si queda como tarea o sigue a `/crear-paso` y `/realizar-paso`.

## 3. El ajuste

Haz el ajuste y corre el arreglo automático del linter solo en los archivos que tocaste, para no cambiar nada más.

## 4. La comprobación

Relee lo que cambiaste, con `git diff` (si ya había cambios sin preparar, revisa solo las líneas que tocaste tú), y comprueba que hace lo que pidió el Director, y nada más. Después, si el proyecto tiene Verificador, corre el Verificador ligero (sus tipos y sus pruebas ligeras atrapan lo que no se ve mirando, como un nombre que quedó viejo en otro archivo). Si todavía no tiene Verificador pero tiene pruebas, corre las pruebas del proyecto. En cualquiera de los dos casos, corrige hasta que pase: si falla algo que tu ajuste no tocó, avísale al Director en vez de arreglarlo, y si sigue fallando después de 3 vueltas, detente y avísale también. No corras el verificador completo.

## 5. El final

Dile al Director, en pocas líneas, qué archivos cambiaste, el resultado de la comprobación (si pasó el Verificador ligero, si todavía no tiene Verificador y pasaron las pruebas del proyecto, recordándole que con el Verificador el proceso es más rápido porque corre solo pruebas ligeras en ajustes, o si todavía no tiene pruebas automáticas) y dónde mirar el ajuste. Si corrige un error que se escapó de un paso, un cambio o un ajuste anterior, dile también en ese mensaje qué capa de control debió atraparlo (el linter, los tipos, una prueba, un revisor o las bases, o si se coló en un ajuste anterior sin revisor ni Verificador completo). Si el ajuste toca lógica, di qué líneas conviene mirar con más cuidado. No escribas resumen ni dejes nada en `Pasos/`. Tu ajuste queda sin preparar (junto con lo que ya tenías sin preparar, si trabajaste con `exigir-limpio: no`), para que el Director lo revise.

Termina el mensaje con este aviso, sin agrandarlo ni suavizarlo, siempre que el Director haya invocado `/realizar-ajuste` explícitamente o sea el primer ajuste implícito de la conversación. En ajustes implícitos siguientes dentro de la misma conversación, omítelo:

> **Revisa este ajuste antes de confirmarlo.** No quedó tan revisado como con `/realizar-paso` o `/realizar-cambio`: ningún revisor lo miró, no lleva pruebas nuevas y [solo corrió el Verificador ligero / solo corrieron las pruebas del proyecto / no corrió ninguna prueba automática, según lo que aplicó]. Después de varios ajustes, puedes preparar los cambios y hacer `/revisar-y-corregir`.
