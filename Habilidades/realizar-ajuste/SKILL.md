---
name: realizar-ajuste
description: Hace un ajuste en un proyecto, de los que se comprueban con solo mirarlos, como un texto, un color o un valor, en una sola sesión, sin plan ni revisor, y lo deja listo para que el Director lo revise. Cada área tiene sus propias instrucciones. Se invoca explícitamente con /realizar-ajuste o de manera implícita cuando el Director pide un cambio en una conversación normal y el AGENTS.md del proyecto manda seguirla.
argument-hint: "[el ajuste] [exigir-limpio: si|no, opcional]"
---

# Realizar un ajuste

Ajuste: $ARGUMENTS

Si no viene nada, pregunta qué ajuste hacer.

Parámetro opcional `exigir-limpio` (`si` o `no`, con o sin tilde): Decide si se exige que no haya cambios sin preparar antes de empezar. Si no se indica, vale `si` cuando el Director invoca `/realizar-ajuste` explícitamente, y `no` cuando la habilidad se activa de manera implícita en una conversación normal.

Cada ajuste es de una sola área, y cada área tiene su propio archivo en `<Trabajo Agéntico>/Habilidades/realizar-ajuste/`, con todo lo que se hace en ella, de principio a fin:

- **`Software.md`:** Cuando el trabajo es en el código de un proyecto o de un subproyecto.

Escoge el área por lo que pide el Director. Si no queda claro, pregúntale. Si el ajuste mezcla áreas, detente y propón partirlo en un ajuste por área. Si su área todavía no tiene archivo, detente y avísale al Director.

Después, lee completo el archivo del área y síguelo.
