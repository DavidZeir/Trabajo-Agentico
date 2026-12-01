# Realizar Ajuste

Para un trabajo pequeño en un proyecto de software, que se comprueba con solo mirarlo (un texto, un estilo, un valor, un nombre o unas pocas líneas de código), se usa `/realizar-ajuste`, en una sola sesión y directo en la rama principal. También se activa de manera implícita cuando el Director pide cambiar código en una conversación normal sin invocar otra habilidad (según `Plantillas/Agents Proyecto.md`), para que ningún cambio suelto salga sin revisar su frontera ni correr el Verificador ligero.

Su diagrama es `Realizar Ajuste.html`. Cada ajuste es de una sola área y el procedimiento operativo de software está en [Habilidades/realizar-ajuste/SKILL.md](../Habilidades/realizar-ajuste/SKILL.md) y [Habilidades/realizar-ajuste/Software.md](../Habilidades/realizar-ajuste/Software.md). Por defecto, cuando el Director lo invoca explícitamente exige no tener cambios sin preparar para que pueda revisar el ajuste aislado. En modo implícito trabaja sobre los cambios actuales para encadenar ajustes en conversación sin tener que preparar el primero.

## Por qué se salta casi todo

Un ajuste no comprueba preferencias, no lleva plan, pruebas nuevas, revisor, Verificador completo ni resumen, y no deja nada en `Pasos/` ni en `Métricas.csv`. Solo consulta las bases cuando el Director pide realizar una idea de `Ideas Aprobadas.md`. Se puede saltar todo eso porque la vía la escoge el Director (o parte de una conversación donde la frontera detiene cualquier trabajo más grande o delicado) y él asume la revisión directa de unas pocas líneas. Si un ajuste contradice las bases, lo atrapan el Director al revisar, `/revisar-y-corregir` tras varios ajustes o `/revisar-codigo-vs-bases`.

## Por qué corre solo el Verificador ligero

Un ajuste no siempre es de interfaz: cambiar un nombre, un valor o unas pocas líneas de código puede romper justo lo que mira el ligero, los tipos o las pruebas ligeras, y lo que asegura que un nombre no quedó viejo en otro archivo son los tipos. No corre el completo, para que siga siendo rápido. Lo que el ligero no corre, como una prueba de interfaz que espera un texto viejo, lo atrapa el próximo paso o cambio, que corre el completo antes de empezar.

## El riesgo

Que esta vía, predeterminada en una conversación normal de los proyectos del flujo, se vuelva la cómoda y se cuelen trabajos más delicados de lo que parecen, sin prueba ni revisor. Lo frenan la frontera (que no investiga de más, porque investigar pesaría más que el ajuste, pero detiene en cuanto ve que no cabe), la revisión del Director, el cierre con `/revisar-y-corregir` tras varios ajustes y la retroalimentación: si un error se cuela por aquí, el cambio o el ajuste que lo arregle muestra qué capa de control debió atraparlo.
