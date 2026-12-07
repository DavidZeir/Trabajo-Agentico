---
name: realizar-ajuste
description: Hace un ajuste en un proyecto, de los que se comprueban con solo mirarlos, como un texto, un color o un valor, en una sola sesión, sin plan ni revisor, y lo deja listo para que el Director lo revise. Cada área tiene sus propias instrucciones. Se invoca explícitamente con /realizar-ajuste o de manera implícita cuando el Director pide un cambio en una conversación normal y el AGENTS.md del proyecto manda seguirla.
argument-hint: "[el ajuste]"
---

> **Activación implícita:** Si el Director no te invocó explícitamente (con `/realizar-ajuste`, `/trabajo-agentico:realizar-ajuste`, `$trabajo-agentico:realizar-ajuste`, `$realizar-ajuste` o desde `/skills`), comprueba primero que el proyecto actual esté conectado (tiene la sección `## Trabajo Agéntico` en el `AGENTS.md` actual o en el de la raíz del proyecto al que remite un subproyecto). Si no está conectado, detente aquí sin cargar el núcleo ni iniciar ninguna configuración.

> **Núcleo de Trabajo Agéntico:** Si todavía no cargaste el núcleo en esta sesión (o vienes de una compactación), lee primero `../trabajo-agentico/SKILL.md` respecto a la carpeta de este `SKILL.md`. Resuelve las rutas relativas a recursos del paquete (`../../Comunes/...`, `../../Programas/...`, `../../Plantillas/...`, `../...`, `./...`) respecto al archivo del paquete que las contiene (las rutas del proyecto como `Bases/`, `Archivos/` y `Temporal/` parten siempre de la raíz del proyecto), e invoca cada `Programas/*.mjs` por su ruta absoluta entre comillas desde la raíz del proyecto.

# Realizar un ajuste

Ajuste: $ARGUMENTS

Si no viene nada, pregunta qué ajuste hacer.

Cada ajuste es de una sola área, y cada área tiene su propio archivo en `../realizar-ajuste/`, con todo lo que se hace en ella, de principio a fin:

- **`Software.md`:** Cuando el trabajo es en el código de un proyecto o de un subproyecto.

Escoge el área por lo que pide el Director. Si no queda claro, pregúntale. Si el ajuste mezcla áreas, detente y propón partirlo en un ajuste por área. Si su área todavía no tiene archivo, detente y avísale al Director.

Después, lee completo el archivo del área y síguelo.
