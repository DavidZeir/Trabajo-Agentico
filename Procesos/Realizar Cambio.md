# Realizar Cambio

Para correcciones y cambios pequeños en un proyecto de software, que quedan fuera de los pasos previstos pero necesitan probarse, se usa `/realizar-cambio`. Funciona como un paso de una sola etapa, en una sola sesión que hace de Líder y de Implementador. Su diagrama es `Realizar Cambio.html`, y el procedimiento operativo completo de software está en [skills/realizar-cambio/Software.md](../skills/realizar-cambio/Software.md).

Lo general de por qué funciona así el flujo está en `Realizar Paso.md`. Aquí van solo las diferencias propias de un cambio y sus razones:

- **Plan corto sin Revisor de Plan:** El plan no se subdivide en etapas y va directo al Director si tiene activada la parada de aprobación (sin pasar por el Revisor Principal).
- **Una sola sesión, sin rama ni copia de trabajo:** La sesión trabaja directo en la rama principal y nunca prepara ni confirma nada, porque la preparación es del Director. Así puede trabajar aunque el Director ya tenga cambios preparados (como un paso todavía en revisión), pero no con cambios sin preparar, porque al final los del cambio tienen que quedar solos para revisarlos.
- **Sin pruebas de aceptación ni gemelas:** Si corrige un error, la primera prueba que escribe es la que lo atrapa y comprueba que falla antes de arreglarlo. No hay gemelas porque las escribiría la misma sesión que escribió el código.
- **Verificador completo directo y solo Revisor de Etapa:** Corre el Verificador completo al terminar el código (en vez del ligero) porque no hay una revisión integrada posterior que lo corra, y solo pasa por el Revisor de Etapa. Tampoco hay vista del código ni fusión.
- **Control de frontera y de bases:** Antes del plan aplica el análisis de `/incluir-idea` sobre las bases para ahorrar una sesión aparte sin dejarlas desactualizadas. Si el cambio no cabe en esta vía o requiere resolver algo con el Director en las bases, se detiene sin tocar código para encauzarlo por la vía que corresponda (las condiciones, las salidas y el momento de actualizar las bases están en [skills/realizar-cambio/Software.md](../skills/realizar-cambio/Software.md)).
- **Aprendizajes en errores escapados:** Cuando arregla un error que se escapó de un paso o de un cambio anterior, los aprendizajes del resumen señalan qué refuerzo del proyecto (regla del linter, regla de estructura, prueba o base) habría evitado esa clase de error.
