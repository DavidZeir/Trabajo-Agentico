# Llamar a Revisores

Así se llama a un revisor desde una habilidad de Trabajo Agéntico. La habilidad dice a cuál llama, en qué momento, qué tiene que revisar y en qué carpeta se guardan sus respuestas.

## A cuál se llama

Lo dicen las preferencias del Director, `<Trabajo Agéntico>/Locales/Preferencias.json`, en la sección del programa de la sesión: el Revisor Principal, en `RevisorPrincipal`, y el Revisor de Etapa, en `RevisorEtapa`. Cada uno dice su programa, por lo general el de la otra empresa, o el mismo si el Director tiene una sola suscripción.

## Los comandos

Se le llama por la terminal, en solo lectura, con el nombre exacto del modelo en vez de `<modelo>`, el que muestra `Comprobar.mjs` junto a la familia que piden las preferencias, con su razonamiento en vez de `<razonamiento>` y, en Codex, con el archivo donde se guarda su respuesta, como dice «Hallazgos y correcciones», en vez de `<archivo de la respuesta>`:

- **Claude:**

  ```
  claude -p --model <modelo> --effort <razonamiento> --tools "Read,Grep,Glob" --disallowedTools "mcp__*"
  ```

- **Codex:**

  ```
  codex exec -m <modelo> -c 'model_reasoning_effort="<razonamiento>"' -s read-only --color never -o "<archivo de la respuesta>"
  ```

Si el comando no está instalado, pídele al Director que lo instale desde un PowerShell normal, como pide la regla de herramientas faltantes de `AGENTS.md`, con `npm install -g @anthropic-ai/claude-code@latest` o con `npm install -g @openai/codex@latest`.

Si la llamada falla porque el comando no encuentra el modelo o no lo acepta, no lo cambies por otro modelo ni por una versión anterior. Lo más probable es que el comando esté desactualizado y todavía no conozca los modelos nuevos: detente y pídele al Director que lo actualice desde un PowerShell normal, con el mismo comando con que se instala.

## El pedido

En cada pedido van el papel del revisor, como «Revisor de Plan» o «Revisor de Etapa», el texto de `<Trabajo Agéntico>/Habilidades/Revisores.md`, el archivo de revisión del área (en software, `<Trabajo Agéntico>/Habilidades/Revisar Software.md`) y lo que tiene que revisar. Los cambios van dentro del pedido, sacados con `git diff`, porque con `claude -p` el revisor no puede correr comandos. Pásale el pedido por la entrada estándar, porque con los cambios adentro puede pasar del largo que Windows permite en un comando. Llámalo desde la carpeta que tiene el código que revisa. En el primer pedido, no le digas que algo ya fue aprobado ni le pases argumentos a favor: las decisiones y los argumentos van solo en las vueltas siguientes, como respuesta a un hallazgo.

## Si se queda sin cupo

Si una llamada falla, revisa su salida y su registro para confirmar si fue por el cupo de su suscripción. Si fue por el cupo, el mensaje dice a qué hora vuelve, como «try again at 7:10 AM» en Codex o «resets 1:10am» en Claude. Si faltan 12 horas o menos, espera hasta esa hora y vuelve a llamarlo. Si faltan más, detente y avísale al Director.

## Hallazgos y correcciones

Cada respuesta se guarda con el papel y la vuelta en el nombre, como `Revisor de Plan 1.md` o `Revisor de Etapa 2.md`, en la carpeta que dice la habilidad.

No aceptes un hallazgo bloqueante ciegamente: la etiqueta de severidad del revisor es solo su criterio, no un veredicto. Antes de cambiar algo, comprueba el código, el plan y las bases, y evalúa qué problema concreto causa en el uso real y qué tan probable es que ocurra:

- **Fallo real en uso normal, o caso raro pero grave** (como perder trabajo del usuario, filtrar datos o secretos, o hacer una acción irreversible sin permiso): Si todavía quedan vueltas, corrígelo y vuelve a llamarlo.
- **Error de lectura, malentendido, caso raro y sin impacto grave, o complejidad que no vale la pena:** No lo dejes a un lado por tu cuenta: discútele con firmeza y con pruebas concretas en la vuelta siguiente. Si te da la razón, lo retira. Si insiste sin aportar algo nuevo que te convenza, no cedas ni abras otra vuelta solo por ese punto.

**Cerrar el ciclo:** Cuando ya no queda nada bloqueante por corregir ni por discutir, o al llegar al techo de vueltas, cierras el ciclo con ese revisor sin seguir corrigiendo y respetas la parada que corresponda si la habilidad tiene una activada en ese punto. Todo hallazgo bloqueante que quede pendiente, salvo lo que la habilidad mande descartar, pasa a los hallazgos sin resolver del resumen: si hubo desacuerdo, lleva los argumentos de los dos, y si no hubo desacuerdo (era un fallo real que se quedó sin vueltas), va tal cual como pendiente.

Aplica las sugerencias del revisor que corrijan algo que quedó mal con el cambio, incluso en la última vuelta al llegar al techo. La corrección de sugerencias no debe ser robustez especulativa, debe ser puntual, de pocas líneas, de bajo riesgo y estar en línea con el plan, las bases y el propio paso o cambio. Comprueba las correcciones como indica la habilidad, sin volver a llamar al revisor si no hubo bloqueantes.
