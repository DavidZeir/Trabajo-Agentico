# Escribir el Resumen

Así escriben `realizar-paso` y `realizar-cambio`, al final, el resumen de un paso o de un cambio y su fila de `Historial/Métricas.csv`. Donde los dos difieren, lo dice cada punto.

## El resumen

Escribe el resumen en `Resumen.md`, en la carpeta del paso o del cambio. Muestra solo lo que el Director necesita para revisar y decidir, sin repetir lo aprobado en el plan (en un paso, el principal y los de las etapas) ni la lista de archivos que ya muestra git. Si la parada `AprobarPlan` estuvo desactivada, enlaza `Plan.md` al inicio para que el Director pueda leerlo desde aquí. Si una sección no tiene nada que reportar, omítela: nunca escribas secciones vacías ni con «Ninguno» o «No aplica». En un cambio, mantenlo proporcional al cambio (unos pocos párrafos cortos).

Los hallazgos bloqueantes que el revisor y quien implementa corrigieron y aprobaron entre ellos no se guardan ni se listan aquí: son parte interna de la implementación, y si el resultado salió limpio y aprobado, al Director solo le llega lo que requiere su criterio o su decisión.

Lleva estas secciones, omitiendo las vacías:

- **Lo que se construyó:** Cada pieza, la lógica de negocio nueva o cambiada y dónde está. En un cambio, qué se cambió en pocas líneas.
- **Cómo se ve:** Si el paso o el cambio cambió lo que ve el usuario, una captura de cada pantalla nueva o cambiada, en cada dispositivo donde funcione la interfaz, como el escritorio y un teléfono en una web, metida en el resumen con `![Qué muestra](Capturas/nombre.jpg)`, para que se vea al leerlo. Tómalas al final, como se miró la interfaz mientras se programaba. En un paso, tómalas en la copia de trabajo de integración, con todas las etapas ya fusionadas. Guárdalas en `Capturas/`, dentro de la carpeta del paso o del cambio, en JPEG, para que pesen poco. Así el Director ve el aspecto de una vez y pide todos los ajustes juntos. Las capturas no van en git, como dice el `.gitignore`.
- **Decisiones y cambios frente al plan:** Todo lo que cambió o agregó algo frente a lo aprobado, siempre, con su razón. De las decisiones tomadas dentro del plan, solo las que valga la pena que el Director conozca.
- **Las revisiones:** Una línea corta de estado por revisor (si aprobó o llegó al techo), sin repetir el conteo de vueltas de «Las cifras». Detalla aquí solo lo que se descartó por ser una decisión a propósito del plan. Los hallazgos que ya se corrigieron y quedaron aprobados no se listan.
- **Las pruebas:** Resumen breve en una o dos líneas de `limpiar-pruebas` (cuántas pruebas se borraron, marcaron como error arreglado o cambiaron de clase, y las líneas antes y después). Detalla una por una solo las borradas de la zona gris, con su razón en una línea.
- **Las cifras:** En una línea compacta. En un paso, cuántas vueltas dio cada etapa con cada revisor, los conflictos al fusionar, las fallas del Verificador después de una fusión y las gemelas que fallaron por el código. En un cambio, cuántas vueltas dio con el Revisor de Etapa. En los dos, los minutos que trabajó la IA, sin contar lo que tardó el Director en contestar. Sácalos de la hora de los mensajes en el registro de tu sesión: en Claude, el `.jsonl` más reciente de la carpeta del proyecto en `%USERPROFILE%\.claude\projects\`, y en Codex, el más reciente de `%USERPROFILE%\.codex\sessions\`.
- **Las comprobaciones manuales:** Una lista corta de lo que las pruebas no alcanzaron a revisar y conviene que el Director mire antes de aprobar. Si el paso o el cambio tocó zonas sensibles de seguridad (como inicio de sesión, permisos, pagos, datos privados, entradas abiertas al exterior, subida de archivos, secretos o actualizaciones), incluye aquí un recordatorio breve de considerar una auditoría de seguridad (como `security-audit` de Cloudflare, en `Prácticas del Director.md`) antes de publicar.
- **Los aprendizajes:** Los que dejó el paso o el cambio para el proyecto, en una o dos líneas cada uno: reglas del Verificador o del linter, pruebas o aclaraciones en las bases o en el `AGENTS.md` del proyecto que evitarían repetir un tropiezo. Si un cambio corrige un error que se escapó de un paso o de un cambio anterior, señala qué refuerzo del proyecto (regla del linter, regla de estructura, prueba o base) habría evitado esa clase de error. El Director decide qué se hace con ellos.
- **Lo que se vio de paso:** Los problemas que se encontraron y que ya venían de antes, sin ser del paso o del cambio.
- **Hallazgos sin resolver:** Los hallazgos bloqueantes que quedaron sin resolver al cerrar el ciclo con un revisor, con por qué son bloqueantes, los argumentos de los dos si hubo desacuerdo, y en un paso, con el revisor y la etapa.
- **Sugerencias por decidir:** Las sugerencias que requieren una decisión del Director, numeradas. Omite las ya aplicadas. El Director lleva las que quiera, una a una, a `incluir-idea`. Lo que él quiera dejar para después, de aquí o de los hallazgos sin resolver, también pasa por `incluir-idea`, que decide con el Director si es una tarea o una idea y dónde va.

## La fila de las métricas

Agrega también una fila a `Historial/Métricas.csv`. Si no existe, créalo con estas columnas: `Fecha,Tipo,Nombre,Etapas,Vueltas con el Revisor de Etapa,Vueltas con el Revisor Principal,Conflictos al fusionar,Fallas del Verificador al fusionar,Minutos,Gemelas fallidas`.

- **En un paso:** El tipo es `Paso`, y las vueltas suman las de todas las etapas y todas las revisiones. Las gemelas fallidas son las que fallaron por el código, y no porque la gemela estuviera mal, y la columna va vacía si `PruebasGemelas` está desactivada.
- **En un cambio:** El tipo es `Cambio`, hay 1 etapa, las vueltas con el Revisor Principal, los conflictos y las fallas al fusionar son 0, y la columna de las gemelas va vacía, porque no hay gemelas.
