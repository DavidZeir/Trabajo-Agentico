# Programas

Aquí van los programas de Trabajo Agéntico: código que ejecuta el computador, a diferencia de las habilidades, que son programas escritos en español que ejecuta la IA. Lo que hace un programa no gasta tókenes y sale siempre igual, porque no interpreta nada: por eso sirve para la parte del trabajo que no necesita criterio, y la IA queda para la que sí lo necesita. Es el mismo principio del Verificador, llevado más allá de las comprobaciones.

Un programa puede llamar a la IA, o a una habilidad, para la parte que necesita criterio, o puede correr solo, de principio a fin, y entregarle al Líder solo el resultado. Si lo usa una habilidad, la habilidad lo nombra en el paso donde lo necesita, como nombra los archivos con instrucciones comunes de `Habilidades/`.

Los programas de aquí son de Trabajo Agéntico y se usan desde aquí, sin copiarlos. Lo que es de un solo proyecto, como su Verificador o los comandos de sus copias de trabajo, va en la carpeta de ese proyecto.

Los que hay hoy:

- `Agents Global/`: Los programas del `AGENTS.md` global:
  - `Construir.mjs`: Construye `Locales/AGENTS.md`, el que leen Claude y Codex, juntando `Plantillas/Agents Global.md`, `ConocimientosDirector` de `Locales/Preferencias.json` y `Locales/Agents Personal.md`, y lo deja de solo lectura. Se corre después de cambiar cualquiera de esas fuentes y después de traer cambios de Trabajo Agéntico. Solo necesita Node.
  - `Instalar.mjs`: Se corre en cada computador al configurar Trabajo Agéntico, y otra vez cuando llega una habilidad nueva o se mueve la carpeta. Se puede correr desde la terminal de Claude o de Codex: a pesar de su nombre, no instala programas (que es lo que tiene que hacerse desde un PowerShell normal), sino que crea enlaces y escribe archivos en la carpeta del usuario.

    Primero comprueba `Locales/Preferencias.json` con `Preferencias/Comprobar.mjs`. Si Codex ya tenía un `AGENTS.md` propio, lo copia a `Locales/Agents Personal.md` y deja un respaldo del original en `.codex` (`AGENTS.md.respaldo`). Si los dos archivos ya tienen reglas propias distintas, se detiene para que el usuario las junte en `Locales/Agents Personal.md`, quite el de Codex y vuelva a correrlo. Si el de Codex es una copia del `AGENTS.md` construido (que reconoce por su primera línea), solo deja el respaldo en `.codex`, porque traería una versión vieja de `Plantillas/Agents Global.md`, y las reglas propias que tuviera esa copia se pasan a mano desde ese respaldo.

    Después corre `Construir.mjs`, para que un fallo al construir no deje a Codex ni a Claude a medias, y enseguida crea el enlace de Codex, agrega la línea de Claude y enlaza en Claude y en Codex las habilidades de `Habilidades/` que todavía no tienen su enlace. Si hay cambios que hacer, abre antes una ventana de Windows que los explica y espera a que el usuario los apruebe. Si ya todo está enlazado, solo vuelve a construir `Locales/AGENTS.md`, sin abrir ventana. Él y `Restaurar.mjs` son los únicos programas que tocan las carpetas `.codex` y `.claude`.
  - `Restaurar.mjs`: Deshace lo que la configuración de Trabajo Agéntico conectó a Claude y a Codex, para cuando el usuario quiera dejar su computador como estaba. Quita los enlaces a las habilidades de aquí, el enlace de Codex y la línea de Claude, y devuelve lo que había antes, con los respaldos que dejó `Instalar.mjs`.

    Si lo de `Locales/Agents Personal.md` no es igual a lo que había en Codex antes de instalar, le pregunta cuál de los dos quiere, con la fecha de cada archivo, y deja marcado de entrada `Agents Personal.md`. Si el usuario cambió su `CLAUDE.md` después de instalar, solo le quita la línea.

    Si encuentra enlaces o una línea que parecen de Trabajo Agéntico en otra carpeta, como queda al moverla, no los toca, porque no puede comprobar que sean de esta instalación: los nombra por si son de una instalación anterior y el usuario quiere quitarlos a mano. Al volver a correrlo después de quitar el enlace roto de Codex, restaura el `AGENTS.md` de Codex si hay respaldo original. En `CLAUDE.md`, una vez quitada a mano la línea vieja, el programa ya no lo toca. No borra nada del usuario ni toca la carpeta de Trabajo Agéntico, y antes de hacer cambios, abre una ventana de Windows que explica lo que va a hacer y espera a que el usuario lo apruebe.
  - `Común.mjs`: Lo que comparten `Instalar.mjs` y `Restaurar.mjs`: las rutas, los respaldos y las ventanas de Windows. Así, una corrección, como las de seguridad del PowerShell que abre las ventanas, les llega a los dos. No se corre solo.
- `Bases/`: Los programas de las bases de los proyectos:
  - `Comprobar.mjs`: Comprueba las citas de las bases de un proyecto: que cada enlace y cada documento nombrado existan, que cada sección citada esté en su documento, que cada índice nombre los documentos de su carpeta y que cada idea aprobada para más adelante tenga su cita en su documento dueño. Con subproyectos, un documento citado por su nombre se busca primero en la carpeta de quien lo cita y después en las de arriba, y en cada subproyecto también revisa su índice, sus decisiones y sus ideas aprobadas.

    No juzga lo que dicen. Sale con el código 1 si encuentra citas rotas. Lo corren las habilidades listadas en `Habilidades/Índice.md`, desde la raíz del proyecto, como dice `Habilidades/Gestión de Bases.md`. Solo necesita Node.
- `Compartir/`: Los programas para compartir un proyecto sin el historial (`Historial/`), las bases ni referencias a Trabajo Agéntico, y el mismo Trabajo Agéntico sin lo de su desarrollo:
  - `Copiar.mjs`: Copia los archivos de un proyecto, tal como están en su carpeta, al clon de su repositorio público, sin las bases, el historial (`Historial/`), el `.ignore`, la carpeta `Archivos` ni `Fuera de Git.md`, y sin la sección de Trabajo Agéntico de su `AGENTS.md` ni los bloques de las bases, el historial y `Archivos` de su `.gitignore`. Git solo le dice qué archivos ignora el `.gitignore`, para que nunca se copien las claves ni lo que se arma solo, como `node_modules`.

    Antes de hacer cambios, comprueba que la carpeta pública sea un repositorio de git sin cambios pendientes, porque la vacía, y prepara y revisa toda la copia, para que un error no la deje a medias. No prepara, no confirma ni sube nada: muestra lo que cambió, y el Director lo revisa y lo sube. Se corre desde aquí, con `node "Programas/Compartir/Copiar.mjs" "carpeta del proyecto" "carpeta del proyecto pública"`.

    Para publicar Trabajo Agéntico desde el repositorio de desarrollo, el origen puede ser la raíz o su carpeta `Método/`. En ambos casos se copian a la raíz pública los archivos que git sigue dentro de `Método/`, con su contenido actual. Se respetan las exclusiones de git, incluidas las de `Locales/`. El programa genera la portada de GitHub en `.github/README.md` a partir de `Introducción.md`, ajustando sus enlaces. Desde una instalación pública se usa como origen la raíz del método. Solo necesita Node y git.

    Desde la raíz del repositorio de desarrollo se corre con `node "Método/Programas/Compartir/Copiar.mjs" "." "carpeta pública"`.
- `Preferencias/`: Los programas de las preferencias del Director:
  - `Comprobar.mjs`: Comprueba `Locales/Preferencias.json`: que tenga sus partes, que cada familia sea una de las de su programa en `Modelos.json`, que el razonamiento esté entre los que Trabajo Agéntico acepta para ese programa y que la parada de antes de subir esté activada. El razonamiento se revisa contra esa lista por programa, y no contra cada modelo: si un modelo no tiene el nivel que se le pide, su programa puede usar uno menor.

    Si recibe el modelo y el razonamiento de la sesión, comprueba también que sean los que piden para el Líder, con el nombre exacto que `Modelos.json` le da a su familia. Sale con el código 1 si las preferencias están mal, y con el 2 si la sesión no es la que piden. Lo corren `Instalar.mjs` y las habilidades que usan preferencias, al empezar, como dice `Habilidades/Comprobar Preferencias.md`. Solo necesita Node.
  - `Modelos.json`: Las familias de los modelos de cada programa, como `opus` o `sol`, con el nombre exacto de su versión de hoy, y los razonamientos que Trabajo Agéntico acepta para cada programa. Las preferencias dicen la familia, así que cuando sale una versión nueva se cambia solo aquí.

Cada programa entra cuando hace falta de verdad, y este archivo dice lo que hace.
