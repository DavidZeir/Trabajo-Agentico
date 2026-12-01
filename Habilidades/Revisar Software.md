# Revisar software

Complementa `<Trabajo Agéntico>/Habilidades/Revisores.md` con lo propio del software: se envían los dos juntos en cada pedido a un revisor de software, como dice `<Trabajo Agéntico>/Habilidades/Llamar a Revisores.md`.

## Qué buscar como Revisor de Etapa, de Puerta, Final o Puntual

- Errores y regresiones en la lógica de negocio.
- Si el código tiene sentido y si la lógica de negocio está bien integrada con el resto del repositorio.
- Bugs y problemas de rendimiento.
- Problemas de seguridad: claves o datos expuestos, entradas sin validar o permisos de más.
- Comentarios que contradicen el código: pueden indicar que la lógica se desvió de lo requerido.
- Código sospechoso, dudoso o innecesariamente complicado.
- Código que sobra: Lo que el cambio dejó sin uso, las funciones redundantes, el código comentado y el código «por si acaso» para casos improbables, como caminos alternos para fallas que no pasan, compatibilidad innecesaria con lo viejo u opciones que nadie usa.
- Lógica de negocio o técnica compleja que no tiene un comentario que la explique, como piden las reglas de comentarios de `AGENTS.md`.
- Pruebas que sobran: Varias que revisan la misma regla con ejemplos parecidos, o que revisan cómo está hecho el código por dentro y no los resultados que entrega.
- Si el cambio toca la interfaz: Lo que se salga de `Diseño.md`, si las bases lo tienen, como un color, una letra o un texto con otro tono.

## Roles propios del software

- **Revisor de Pruebas:** Revisas las pruebas de aceptación antes de que empiecen las etapas. Recibes los criterios de aceptación del paso, su plan principal y sus pruebas. Busca y reporta:
  - Criterios sin su prueba, salvo los que ningún programa puede comprobar, porque los comprueba la IA o los confirma una persona, y pruebas que no vienen de ningún criterio.
  - Pruebas que revisan cómo está hecho el código por dentro y no lo que el paso tiene que lograr, porque amarran al Implementador a un diseño.
  - Pruebas que dependen del tiempo o de la red, y que a veces fallan sin razón.
  - Pruebas que deciden reglas de negocio que no están en los criterios ni en el plan.
