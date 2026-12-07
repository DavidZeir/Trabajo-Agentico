---
name: auditar-bases
description: Audita en frío todas las bases del proyecto, como un implementador que solo tiene esos documentos, corrige en bucle únicamente los fallos mecánicos inequívocos que no alteran decisiones y reporta especificaciones incompletas o contradictorias, arquitectura defectuosa y tecnologías desaconsejables. Úsala antes de realizar un paso pendiente o como revisión estructural.
argument-hint: "[tema o paso a auditar, opcional]"
disable-model-invocation: true
---

> **Núcleo de Trabajo Agéntico:** Si todavía no cargaste el núcleo en esta sesión (o vienes de una compactación), lee primero `../trabajo-agentico/SKILL.md` respecto a la carpeta de este `SKILL.md`. Resuelve las rutas relativas a recursos del paquete (`../../Comunes/...`, `../../Programas/...`, `../../Plantillas/...`, `../...`, `./...`) respecto al archivo del paquete que las contiene (las rutas del proyecto como `Bases/`, `Archivos/` y `Temporal/` parten siempre de la raíz del proyecto), e invoca cada `Programas/*.mjs` por su ruta absoluta entre comillas desde la raíz del proyecto.

# Auditar las bases

Vas a implementar este sistema desde cero y solo tienes los documentos de la carpeta `Bases`, en la raíz del proyecto (empieza por su `Índice.md`). Revisa esas bases y busca problemas como:

- Especificaciones de lógica de negocio incompletas o contradictorias.
- Arquitectura ineficiente, defectuosa o más compleja de lo necesario.
- Tecnologías elegidas desaconsejables.
- Prácticas actuales que el diseño ignora y que cambiarían algo de las bases, por ejemplo cómo se miden, vigilan y limitan los agentes. Si el alcance toca la arquitectura o las tecnologías, investígalas en la web y cita las fuentes. No traigas modas que sumen complejidad sin resolver nada de este sistema.

Alcance: $ARGUMENTS

Si no viene nada, haz una revisión general de las bases. Si viene un tema o un paso, revisa eso y lo que necesite de los demás documentos.

## Reglas

- Antes de leer las bases, comprueba sus citas, como dice «Comprobar las citas», en `../../Comunes/Gestión de Bases.md`.
- No asumas nada: lo que tendrías que suponer porque los documentos no lo dicen, conviértelo en una pregunta.
- No te vuelvas excesivamente detallista. La especificación no tiene que describir cada detalle. Lo que un buen implementador decidiría solo no es un hueco.
- También son contradicciones: una idea que `Ideas Descartadas.md` ya descartó pero sigue apareciendo en otro documento, un concepto con un nombre distinto al que le da el Glosario y lo que un subproyecto contradiga de las bases de arriba.
- Si las bases tienen subproyectos, revisa también sus carpetas junto con las de arriba.
- Comprueba si alguna decisión de las bases contradice una idea de `Ideas Aprobadas.md`. Señala también si falta la referencia en su documento dueño o si una referencia apunta a una idea que ya salió de `Ideas Aprobadas.md`.
- No leas `Ideas por Decidir.md` durante la revisión.
- **Corrección automática solo para lo mecánico:** Puedes corregir en bucle (hasta 5 vueltas, volviendo a correr «Comprobar las citas» y revisando las secciones tocadas en cada vuelta) únicamente los fallos mecánicos inequívocos que no alteran ninguna decisión del proyecto, por ejemplo citas rotas cuyo destino correcto es evidente, erratas claras, nombres escritos distinto al Glosario sin cambiar el sentido o referencias vencidas a ideas que ya salieron de `Ideas Aprobadas.md`. Nunca edites ni resuelvas por tu cuenta contradicciones de fondo, huecos de lógica de negocio, cambios de arquitectura o tecnologías, ni ningún caso con ambigüedad: todo eso se reporta para que el Director decida.

## Qué entregar

En español, corto y concreto, con el documento y la sección de cada punto, y primero lo más importante. Lo que está bien no lo menciones.

1. **Correcciones mecánicas aplicadas**, si hubo: Qué se corrigió y en qué documentos (dejadas sin preparar para revisión del Director).
2. **Citas rotas sin resolver**, si el programa encontró alguna que no tiene un destino inequívoco, como las dice él.
3. **Problemas**, por tipo (lógica de negocio, arquitectura, tecnologías y prácticas actuales). Cada uno en una o dos líneas: qué está mal, por qué y qué harías en su lugar.
4. **Preguntas** para terminar de cerrar la especificación, primero las que cambiarían la lógica de negocio o la arquitectura.

Después, resuelve las preguntas con el Director. Cuando te pida incluir una respuesta, hazlo con la habilidad `incluir-idea`.
