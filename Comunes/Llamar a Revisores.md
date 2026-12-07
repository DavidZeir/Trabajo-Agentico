# Llamar a Revisores

Así se llama a un revisor desde una habilidad de Trabajo Agéntico. La habilidad dice a cuál llama, en qué momento, qué tiene que revisar y en qué carpeta se guardan sus respuestas.

## A cuál se llama

Lo dicen las preferencias del Director, `~/.trabajo-agentico/Preferencias.json`, en la sección del programa de la sesión: el Revisor Principal, en `RevisorPrincipal`, y el Revisor de Etapa, en `RevisorEtapa`. Cada uno dice su programa, por lo general el de la otra empresa, o el mismo si el Director tiene una sola suscripción.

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

- **Antigravity:**

```
  agy --model <modelo> --effort <razonamiento> --disable-slash-commands --settings "<ruta absoluta a ./Revisor Antigravity.json>" --input-format stream-json --output-format stream-json
  ```

Si el comando no está instalado, pídele al Director que lo instale desde una terminal o PowerShell normal, como pide la regla de herramientas faltantes de `AGENTS.md`: en Claude con `npm install -g @anthropic-ai/claude-code@latest`, en Codex con `npm install -g @openai/codex@latest` y en Antigravity con `irm https://antigravity.google/cli/install.ps1 | iex` en Windows o `curl -fsSL https://antigravity.google/cli/install.sh | bash` en macOS y Linux (seguido de abrir una terminal nueva y correr `agy` para iniciar sesión).

Si la llamada falla porque el comando no encuentra el modelo o no lo acepta, no lo cambies por otro modelo ni por una versión anterior. Lo más probable es que el comando esté desactualizado y todavía no conozca los modelos nuevos (o, en Antigravity, que el modelo no soporte ese nivel de razonamiento, como `carbon` con `xhigh`): detente y pídele al Director que lo actualice desde una terminal normal (PowerShell en Windows, con el mismo comando de instalación en Claude y en Codex, y con `agy update` en Antigravity) o que ajuste las preferencias.

## El pedido

Resuelve `./Revisor Antigravity.json` a su ruta absoluta respecto a este archivo antes de llamar a `agy`, manteniendo la carpeta del proyecto revisado como directorio de trabajo. En el paquete de habilidades, incluye también en el pedido la regla de no abrir, leer ni buscar archivos de secretos (de Reglas de trabajo), las reglas de código y las definiciones del Glosario de `../skills/trabajo-agentico/SKILL.md` que presupone `Revisar Software.md`, para que el revisor funcione y respete los secretos aunque el plugin no esté instalado en su programa.

En cada pedido van el papel del revisor, como «Revisor de Plan» o «Revisor de Etapa», el texto de `./Revisores.md`, el archivo de revisión del área (en software, `./Revisar Software.md`) y lo que tiene que revisar. Los cambios van dentro del pedido, sacados con `git diff`, porque ni `claude -p` ni el revisor de Antigravity pueden correr comandos. Pásale el pedido por la entrada estándar, porque con los cambios adentro puede pasar del largo que Windows permite en un comando.

En Antigravity, la entrada estándar va en UTF-8 sin BOM como una sola línea JSON (`{"event":"user","message":{"content":"<pedido>"}}`), sin crear archivos temporales, cerrando la entrada estándar tras enviarla para que `agy` termine al emitir el evento `result`. Al leer la salida (`stream-json`), verifica el código de salida del proceso y que el evento `result` tenga `status: "SUCCESS"`, y guarda únicamente `result.response` como informe Markdown (conservando el diagnóstico si falla). No fijes tiempos límite cortos en `--print-timeout` (su valor predeterminado `0` espera a que termine).

Llámalo desde la carpeta que tiene el código que revisa. En el primer pedido, no le digas que algo ya fue aprobado ni le pases argumentos a favor: las decisiones y los argumentos van solo en las vueltas siguientes, como respuesta a un hallazgo.

## Si se queda sin cupo

Si una llamada falla, revisa su salida y su registro para confirmar si fue por el cupo de su suscripción. Si fue por el cupo, el mensaje dice a qué hora vuelve, como «try again at 7:10 AM» en Codex o «resets 1:10am» en Claude. Si faltan 12 horas o menos, espera hasta esa hora y vuelve a llamarlo. Si faltan más, detente y avísale al Director.

## Hallazgos y correcciones

Cada respuesta se guarda con el papel y la vuelta en el nombre, como `Revisor de Plan 1.md` o `Revisor de Etapa 2.md`, en la carpeta que dice la habilidad.

No aceptes un hallazgo bloqueante ciegamente: la etiqueta de severidad del revisor es solo su criterio, no un veredicto. Antes de cambiar algo, clasifica cada hallazgo bloqueante comprobando el código, el plan y las bases, según qué problema concreto causa en el uso real y qué tan probable es que ocurra:

- **Fallo real en uso normal, o caso raro pero grave** (como perder trabajo del usuario, filtrar datos o secretos, o hacer una acción irreversible sin permiso): Si todavía quedan vueltas, corrígelo y vuelve a llamarlo.
- **Error de lectura, malentendido, caso raro y sin impacto grave, o complejidad que no vale la pena:** No lo dejes a un lado por tu cuenta: discútele con firmeza y con pruebas concretas en la vuelta siguiente. Que el revisor haya reproducido el caso en una prueba artificial con condiciones raras encadenadas no lo vuelve probable ni bloqueante: si en el uso normal casi nunca ocurre y no tiene impacto grave, discútelo desde la primera vuelta en vez de parchar para cerrar rápido. Si te da la razón, lo retira. Si insiste sin aportar algo nuevo que te convenza, no cedas ni abras otra vuelta solo por ese punto.

**Cerrar el ciclo:** Cuando ya no queda nada bloqueante por corregir ni por discutir, o al llegar al techo de vueltas, cierras el ciclo con ese revisor sin seguir corrigiendo y respetas la parada que corresponda si la habilidad tiene una activada en ese punto. Todo hallazgo bloqueante que quede pendiente, salvo lo que la habilidad mande descartar, pasa a los hallazgos sin resolver del resumen: si hubo desacuerdo, lleva los argumentos de los dos, y si no hubo desacuerdo (era un fallo real que se quedó sin vueltas), va tal cual como pendiente.

Aplica las sugerencias del revisor que corrijan algo que quedó mal con el cambio, incluso en la última vuelta al llegar al techo. La corrección de sugerencias no debe ser robustez especulativa, debe ser puntual, de pocas líneas, de bajo riesgo y estar en línea con el plan, las bases y el propio paso o cambio. Comprueba las correcciones como indica la habilidad, sin volver a llamar al revisor si no hubo bloqueantes.
