---
name: auditar-trabajo-vs-bases
description: Audita el resultado completo del proyecto (código, diseño, documentos u otro trabajo) contra las especificaciones vigentes de todas sus bases. Corrige en bucle únicamente los fallos mecánicos inequívocos que no alteran decisiones, reporta lo que hace distinto, lo que falta y lo que las bases no describen, y sugiere qué sobra. Úsala cuando el proyecto haya crecido, para comprobar que las bases siguen siendo la fuente de verdad.
argument-hint: "[tema, paso o carpeta a auditar, opcional]"
disable-model-invocation: true
---

> **Núcleo de Trabajo Agéntico:** Si todavía no cargaste el núcleo en esta sesión (o vienes de una compactación), lee primero `../trabajo-agentico/SKILL.md` respecto a la carpeta de este `SKILL.md`. Resuelve las rutas relativas a recursos del paquete (`../../Comunes/...`, `../../Programas/...`, `../../Plantillas/...`, `../...`, `./...`) respecto al archivo del paquete que las contiene (las rutas del proyecto como `Bases/`, `Archivos/` y `Temporal/` parten siempre de la raíz del proyecto), e invoca cada `Programas/*.mjs` por su ruta absoluta entre comillas desde la raíz del proyecto.

# Auditar el trabajo contra las bases

Compara el resultado actual del proyecto (código, diseño, documentos u otro trabajo) con todos los documentos de `Bases`, empezando por su `Índice.md`. Para esta comparación, ignora únicamente `Ideas por Decidir.md`, `Ideas Aprobadas.md`, `Ideas Descartadas.md`, `Pasos Terminados.md` y `Tareas Terminadas.md`, también los de los subproyectos. Lee `Pasos Pendientes.md` solo para no tener en cuenta lo que falta construir: lo que las bases especifican para un paso pendiente no es una diferencia, aunque todavía no exista o sea diferente. La excepción es un paso que ya se realizó y solo espera que una persona confirme un criterio: su resultado ya está hecho, así que sí se compara. Si sus marcas no dicen si ya se realizó, pregúntaselo al Director. Si el alcance es un paso, usa su entrada en `Pasos Pendientes.md` o en `Pasos Terminados.md` solo para saber qué especificación revisar.

- Lo que las bases especifican y el resultado no cumple o hace de otra manera.
- Lo que el resultado hace y las bases no describen, cuando es lógica de negocio, estructura o arquitectura.
- La interfaz o las piezas visuales que se salen de `Diseño.md`, si las bases lo tienen, como un color, una letra o un texto con otro tono. Si hace falta ver cómo se ve una página, ábrela con el navegador.
- Lo que sobra: Lo que incumple la regla «Borra lo que sobra» de `AGENTS.md` (código o material sin uso, redundante, comentado o «por si acaso»), y lo que las bases ya no piden, como lo que quedó de una idea descartada o reemplazada.

Alcance: $ARGUMENTS

Si no viene nada, revisa el proyecto completo. Si viene un tema, un paso o una carpeta, revisa eso y lo que necesite del resto.

## Reglas

- Las bases están en la carpeta `Bases`, en la raíz del proyecto. Si no existe, detente y avísale al Director.
- Antes de leer las bases, comprueba sus citas, como dice «Comprobar las citas», en `../../Comunes/Gestión de Bases.md`.
- Si las bases tienen subproyectos, compara el trabajo también con sus carpetas y reporta como diferencia si un subproyecto sigue algo de su carpeta que contradice las bases de arriba.
- Si el proyecto es muy grande para revisarlo de una vez, revísalo por partes, según el mapa de carpetas del `AGENTS.md`, y di qué partes revisaste.
- No decidas cuál de los dos está bien: reporta la diferencia. Esa decisión es del Director.
- No te vuelvas excesivamente detallista: las bases no describen cada detalle de implementación, y lo que un buen ejecutor decidiría solo no es una diferencia.
- **Corrección automática solo para lo mecánico:** Puedes corregir en bucle (hasta 5 vueltas, volviendo a correr «Comprobar las citas» y comprobando lo tocado en cada vuelta) únicamente los fallos mecánicos inequívocos que no alteran ninguna decisión del proyecto, por ejemplo citas rotas cuyo destino correcto es evidente o erratas claras en `Bases`. Nunca edites por tu cuenta diferencias reales entre el trabajo y las bases, ni borres código o material dudoso: todo eso se reporta para que el Director decida.

## Qué entregar

En español, corto y concreto, y primero lo más importante. Lo que coincide no lo menciones.

1. **Correcciones mecánicas aplicadas**, si hubo: Qué se corrigió y en qué documentos (dejadas sin preparar para revisión del Director).
2. **Citas rotas sin resolver**, si el programa encontró alguna que no tiene un destino inequívoco, como las dice él.
3. **Diferencias**, cada una en una o dos líneas: indica qué falta, qué funciona de otra manera o qué hace el trabajo que las bases no describen, con el documento, la sección y el archivo correspondiente.
4. **Sugerencias de limpieza**, con lo que sobra. Cada una en una línea: el archivo y por qué sobra.
5. **Preguntas**, cuando no esté claro qué quisieron decir las bases.

Después, el Director decide cada diferencia, una a una: primero con `/incluir-idea` y, si hay que corregir el trabajo, después con `/realizar-cambio`. Las sugerencias de limpieza que acepte se borran con `/realizar-cambio`.
