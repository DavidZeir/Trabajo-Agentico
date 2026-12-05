# Locales

Aquí va lo de Trabajo Agéntico que no va en git. De esta carpeta, solo este archivo está en git: lo demás queda en el computador de cada quien, para que nadie publique lo suyo ni se lo imponga a los demás.

Lo propio del Director se copia a mano a un computador nuevo, desde otro, como dice `Configuración.md`:

- `Agents Personal.md`: Lo que el Director le agrega al `AGENTS.md` global, como sus reglas de estilo o sus preferencias de trabajo. Es opcional: si no existe o está vacío, el `AGENTS.md` de aquí se construye solo con lo de Trabajo Agéntico y `ConocimientosDirector` de `Preferencias.json`. Al instalar, `Programas/Agents Global/Instalar.mjs` copia aquí lo que ya tenía el `AGENTS.md` de Codex, con las excepciones que explica `Programas/Índice.md`.
- `reglas-personales.mts`: Las reglas personales del linter, para los proyectos de TypeScript. Cada proyecto tiene su copia, y su linter la carga si existe.
- `Preferencias.json`: Lo que el Director decide: la familia del modelo y el razonamiento de cada papel, como `opus` con `high`, en una sección por cada programa que usa, las paradas, que son los momentos en que la IA lo espera, las vueltas máximas, el techo de cada revisor, las pruebas gemelas, que el Líder hace o no después de cada etapa, las líneas para una etapa propia, el tamaño orientativo desde el que una pieza con frontera clara va en su propia etapa (como detalla `Habilidades/realizar-paso/Software.md`), la sugerencia de los MCP de diseño, que las habilidades de diseño hacen hasta que el Director diga que no, y los conocimientos del Director (`ConocimientosDirector`), una lista abierta de las áreas que domina (como `["software"]`, o `[]` si no domina ninguna) que `Construir.mjs` inyecta en `Locales/AGENTS.md` para ajustar cómo se comunica la IA. Si los revisores de un programa son de ese mismo programa, no hay revisor externo.

  Nace de una de las dos plantillas de `Plantillas/`: `Preferencias.json`, para una sola suscripción, o `Preferencias Dos Suscripciones.json`, para las dos. Lo revisa `Programas/Preferencias/Comprobar.mjs` junto con `Programas/Preferencias/Modelos.json`, como explica `Programas/Índice.md`.

Lo que se arma en cada computador no se copia:

- `AGENTS.md`: El Glosario de Trabajo Agéntico y las reglas globales para todos los proyectos, el archivo que leen Claude y Codex en todas las sesiones. No se edita: lo construye `Programas/Agents Global/Construir.mjs`, juntando `Plantillas/Agents Global.md`, que es igual para todos, `ConocimientosDirector` de `Preferencias.json` y `Agents Personal.md`, que es lo propio del Director.
- `Proyectos.md`: Los proyectos de este computador que usan Trabajo Agéntico, para llevarles los cambios de lo que se copia a ellos, como las plantillas de `Plantillas/`. No se copia porque solo se supervisan los configurados en el computador local, que son los que están al alcance de actualización.

## Cómo leen Claude y Codex el AGENTS.md

- Codex lee sus reglas globales de `%USERPROFILE%\.codex\AGENTS.md`. Ese archivo no es una copia: es un enlace simbólico que apunta al `AGENTS.md` de aquí. El `AGENTS.md` global queda fuera del límite predeterminado de 32 KiB de Codex (`project_doc_max_bytes`), que se reparte solo entre los `AGENTS.md` del proyecto desde su raíz hasta la carpeta de trabajo. Si alguna vez hace falta comprobar cuánto texto llega al modelo, se verifica con `codex debug prompt-input`.
- Claude lee `%USERPROFILE%\.claude\CLAUDE.md`, que tiene sus instrucciones propias y trae el `AGENTS.md` de aquí directamente, sin pasar por el enlace de Codex, con la línea `@[carpeta de Trabajo Agéntico]/Locales/AGENTS.md`. La ruta va con `/` en vez de `\` y con una barra invertida antes de cada espacio, como en `Trabajo\ Agéntico`. Esa barra es obligatoria: sin ella, Claude corta la ruta en el primer espacio y no carga las reglas.

Así, cada vez que se construye el `AGENTS.md` de aquí, cambian las reglas de los dos programas desde la siguiente sesión. Las sesiones que ya están abiertas siguen con lo que cargaron al empezar.

## Cuidado al editarlo

No se edita: se editan sus fuentes (`Plantillas/Agents Global.md`, `ConocimientosDirector` en `Preferencias.json` y, si se usa, `Agents Personal.md`) y se vuelve a construir, como dice su primera línea. Por eso queda de solo lectura. Si alguien lo editara desde `.codex` o desde la configuración de Codex, Codex podría reemplazar el enlace por un archivo normal, y las dos copias se separarían sin avisar.

## Cómo saber que el enlace sigue bien

El Explorador lo muestra como un archivo normal. En PowerShell, este comando debe mostrar `<SYMLINK>` y el destino entre corchetes:

```
cmd /c dir "$env:USERPROFILE\.codex"
```

## Cómo volver a crear el enlace

Si se perdió, por ejemplo al reinstalar Codex, se vuelve a correr `node "Programas/Agents Global/Instalar.mjs"` en la carpeta de Trabajo Agéntico, como explica `Programas/Índice.md`. Funciona sin permisos de administrador porque Windows tiene activo el modo de programador, como pide `Configuración.md`.

## Cómo quitar el enlace sin perder las reglas

Este comando de PowerShell borra solo el enlace y deja intacto el `AGENTS.md` de aquí:

```
cmd /c del "$env:USERPROFILE\.codex\AGENTS.md"
```

## Cómo dejar el computador como estaba

Si el usuario ya no quiere Trabajo Agéntico en su computador, se corre `node "Programas/Agents Global/Restaurar.mjs"` en la carpeta de Trabajo Agéntico. Lo que deshace y lo que devuelve está en `Programas/Índice.md`.

## Si se mueve Trabajo Agéntico

Si esta carpeta cambia de lugar o de nombre, el enlace de Codex y los enlaces de las habilidades quedan rotos, y la línea de Claude apunta a un lugar que no existe. Se arregla corriendo `node "Programas/Agents Global/Instalar.mjs"` desde la carpeta nueva, que rehace el enlace de Codex y los de las habilidades de esta carpeta y agrega la línea nueva, y quitando a mano la línea vieja de `%USERPROFILE%\.claude\CLAUDE.md`.
