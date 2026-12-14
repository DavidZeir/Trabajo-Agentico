---
name: configurar-proyecto
description: "Configura un proyecto con Trabajo Agéntico: empieza un proyecto nuevo desde las plantillas, suma el flujo a un proyecto que ya existía, termina de alistar un proyecto recién clonado en otro computador o compara un proyecto ya conectado contra las plantillas y conectores vigentes para ponerlo al día. Solo la invoca el Director."
argument-hint: "[URL del repositorio o indicación, opcional]"
disable-model-invocation: true
---

> **Núcleo de Trabajo Agéntico:** Si todavía no cargaste el núcleo en esta sesión (o vienes de una compactación), lee primero `../trabajo-agentico/SKILL.md` respecto a la carpeta de este `SKILL.md`. Resuelve las rutas relativas a recursos del paquete (`../../Comunes/...`, `../../Programas/...`, `../../Plantillas/...`, `../...`, `./...`) respecto al archivo del paquete que las contiene (las rutas del proyecto como `Bases/`, `Archivos/` y `Temporal/` parten siempre de la raíz del proyecto), e invoca cada `Programas/*.mjs` por su ruta absoluta entre comillas desde la raíz del proyecto.

# Configurar un proyecto

Pedido: $ARGUMENTS

Configuras la carpeta actual para trabajar con el flujo de Trabajo Agéntico. Antes de hacer cambios, identifica en cuál de los cuatro casos está la carpeta y confírmaselo al Director si hay alguna duda.

## 1. Detectar el caso y comprobar requisitos

1. Inspecciona la carpeta actual: si está vacía, si ya tiene archivos o repositorio git, si ya tiene `Bases/` y si `AGENTS.md` ya contiene la sección `## Trabajo Agéntico`.
2. Clasifica la carpeta en uno de los cuatro casos:
   - **Caso 1 (Proyecto nuevo):** Carpeta vacía (o recién creada para clonar un repositorio vacío).
   - **Caso 2 (Proyecto existente sin el flujo completo):** Tiene archivos o código, pero todavía le falta configurar el flujo (no tiene `## Trabajo Agéntico` en `AGENTS.md`, no tiene `Bases/` o tiene solo una configuración parcial). Completa únicamente lo que falte, respetando lo que ya existe.
   - **Caso 3 (Proyecto del flujo recién clonado en otro computador):** Ya tiene `Bases/` y `## Trabajo Agéntico` en `AGENTS.md`, y el Director indica que acaba de clonarlo aquí (o faltan `Archivos/` o lo listado en `Fuera de Git.md`). Si el Director pidió poner al día plantillas o conectores, prioriza el Caso 4.
   - **Caso 4 (Proyecto ya conectado, para poner al día):** Ya usa el flujo en este computador y el Director quiere comprobar qué cambió en las plantillas o en el conector vigente.
3. Comprueba si falta algún requisito del computador que impida trabajar con el flujo (como `git`, `node`, los comandos de terminal `claude`, `codex` o `agy` según las preferencias del Director, o lo que pida el conector del proyecto) y avisa qué falta.

## 2. Escoger o identificar conector

En los casos 1 y 2, pregúntale al Director qué tipo de proyecto es, con estas opciones y en este orden:

- **Proyecto general:** Una empresa, un negocio, una marca, una organización o un producto, y también lo que no es un programa, como una investigación, un evento o un libro. Va de primera porque es el proyecto más común. No usa ningún conector: se configura con los pasos generales de abajo, sin código en la raíz. Si después tiene una web o un programa, entra como subproyecto, con `/configurar-subproyecto`, y se hace con el conector de su tecnología, si lo tiene.
- **Los archivos de `../../Conectores/`, menos su `Índice.md`:** Una opción por cada uno, para un proyecto que es solo un programa de esa tecnología, como una web o una aplicación de escritorio.
- **Otro:** Un programa de una tecnología que todavía no tiene conector.

Si elige un conector, léelo completo antes de seguir: dice cómo se configura ese tipo de proyecto, y donde indique algo distinto a los pasos generales de abajo, vale lo que dice el conector.

En los casos 3 y 4, identifica qué conector usa el proyecto, si usa alguno (o pregúntaselo si no es evidente), y léelo completo antes de seguir, para comprobar los requisitos locales del computador y los cambios del conector.

## 3. Ejecutar según el caso

### Caso 1: Proyecto nuevo

1. Antes de copiar archivos, define el repositorio git con el Director. Explica que es un repositorio en palabras simples: es la carpeta donde se guarda el proyecto junto con el historial de todos sus cambios, y puede quedarse solo en este computador o conectarse a GitHub para tener respaldo en la nube y trabajar desde otros equipos. Ofrécele las dos opciones:
   - **Solo en este computador por ahora:** Ideal si está probando o todavía no tiene cuenta ni repositorio en GitHub. Inicializa la carpeta con `git init`.
   - **Conectado a GitHub desde ya:** Si ya tiene un repositorio privado y vacío en GitHub y tiene su dirección o si quiere crearlo, guía al Director para hacerlo. Cuando recibas la dirección del repositorio, comprueba que sea privado (o pregúntaselo si no se puede consultar) y clónalo directamente en la carpeta actual, sin crear otra carpeta adentro. Si el repositorio no es privado, confirma claramente y contundentemente con el Director si eso es lo que realmente quiere y las implicaciones de un repositorio público, considerando que las `Bases/` con todas las decisiones del proyecto entran a git.

   Espera la respuesta del Director antes de continuar.

   **Inicio de sesión en GitHub:** Nunca intentes iniciar sesión en GitHub por tu cuenta (ni abriendo navegador ni con automatización de pantalla). Si `git` pide iniciar sesión o falla por falta de autenticación en este computador, detente y muéstrale al Director cómo iniciar sesión él mismo en PowerShell o Terminal (en Windows con `git credential-manager github login`, eligiendo el navegador y autorizando en GitHub, o autenticando git en su sistema) y que te avise al terminar para continuar.
2. **Identificación de los cambios en git.** Una vez creado o clonado el repositorio, comprueba qué nombre y correo tiene configurados con `git config user.name` y `git config user.email`. Conserva los datos que ya estén configurados.
   - Si ambos están configurados, continúa sin preguntar.
   - Si falta alguno y conectó GitHub, obtén el usuario con `git credential-manager github list` (si hay varias cuentas pregúntale cuál usar, y si no hay ninguna o falta el gestor pídele su usuario de GitHub), consulta `https://api.github.com/users/<usuario>` (público) para leer su `id` y su `name` (o el propio `<usuario>` si no tiene `name`), y configura lo que falte en este repositorio: `git config user.name "<nombre>"` y `git config user.email "<id>+<usuario>@users.noreply.github.com"`.
   - Si falta alguno y empezó sin GitHub, pídele en lenguaje sencillo un nombre (o nombre de usuario) para anotar quién guarda cada cambio en el proyecto, y configura lo que falte en este repositorio (`git config user.name` con ese nombre y/o `git config user.email` con `local+<nombre-sin-espacios-en-minúsculas>@users.noreply.github.com`).
3. Copia desde `../../Plantillas/`:
   - `Bases/` y `Archivos/`, con esos nombres.
   - `Agents Proyecto.md` como `AGENTS.md`.
   - Crea `CLAUDE.md` con una sola línea: `@AGENTS.md`.
   - `Plantilla .gitignore`, `Plantilla .ignore`, `Plantilla .gitattributes` y `Plantilla .editorconfig` con sus nombres reales (`.gitignore`, `.ignore`, `.gitattributes` y `.editorconfig`).
   - `Plantilla .claude/` como `.claude/`.
4. Pon el nombre del proyecto (el nombre de la carpeta actual) en el título de `Bases/Índice.md`. Prepara únicamente los archivos de la instalación que git no ignore y confírmalos en este computador con el mensaje «Configuración inicial de Trabajo Agéntico». No los subas.
5. Después de confirmar la instalación, pregúntale al Director por el propósito del proyecto y escríbelo en «El propósito» de `Bases/Justificación.md`, siguiendo `../../Comunes/Llenar las Plantillas.md`. Si todavía no lo tiene claro, déjalo para después. Deja sin preparar el propósito y los demás cambios posteriores a la instalación.
6. Si existe `~/.trabajo-agentico/`, anota el nombre de esta carpeta en `~/.trabajo-agentico/Proyectos.md` (créalo si no existe).

### Caso 2: Proyecto existente sin el flujo completo

1. **Repositorio git y privacidad:** Si la carpeta todavía no es un repositorio git, sigue la explicación simple de repositorio, las opciones y las reglas de privacidad e inicio de sesión del paso 1 del Caso 1 antes de configurar la firma local; como la carpeta ya tiene archivos, en lugar de `git clone`, inicialízala con `git init` y, si conecta a un remoto de GitHub, enlázalo con `git remote add origin <dirección>`. Si ya tiene un remoto, comprueba que sea privado (o pregúntaselo al Director si no se puede consultar), y si es público aplica la misma confirmación clara y contundente del paso 1 del Caso 1 antes de incorporar `Bases/` a git.
2. **`Bases/` y `Archivos/`:** Si alguna de las dos carpetas no existe, cópiala desde `../../Plantillas/`. Si ya existe, compárala con su plantilla y copia únicamente los documentos de plantilla que falten (como `Bases/Índice.md`), conservando intactos los archivos que el Director ya llenó. Si creaste `Bases/Índice.md`, pon el nombre del proyecto en su título.
3. **`AGENTS.md` y `CLAUDE.md`:** Comprueba por separado si ya existe cada pieza antes de agregarla. Si no existe `AGENTS.md`, copia `../../Plantillas/Agents Proyecto.md`. Si ya existe y todavía no tiene la sección `## Trabajo Agéntico`, agrégala al principio y deja el contenido previo después de la línea separadora final (si ya la tiene, no la dupliques). Si no existe `CLAUDE.md`, créalo con `@AGENTS.md`. Si ya existe y no contiene `@AGENTS.md`, agrega esa línea al principio.
4. **`.gitignore`, `.ignore`, `.gitattributes`, `.editorconfig` y `.claude/settings.json`:** Si alguno no existe, cópialo desde su plantilla con su nombre real. Si ya existe, agrega únicamente los bloques o reglas que falten, conservando intactos los bloques de `Plantilla .gitignore` (porque `Programas/Compartir/Copiar.mjs` los busca por su texto). Si el proyecto ya tenía archivos de texto en CRLF, pásalos a LF (y anota en el resumen final cuántos se normalizaron).
5. Pregunta por el propósito para `Bases/Justificación.md` (si sigue vacío y quiere llenarlo ahora) y, si hay repositorio git, aplica el paso 2 del Caso 1.
6. Si existe `~/.trabajo-agentico/`, anota el proyecto en `~/.trabajo-agentico/Proyectos.md`.

### Caso 3: Proyecto recién clonado en otro computador

1. Si existe `~/.trabajo-agentico/`, anota el proyecto en `~/.trabajo-agentico/Proyectos.md` si todavía no está.
2. Lee `Fuera de Git.md` si existe en la raíz del proyecto, e indícale al Director qué archivos debe copiar desde el otro computador y qué enlaces de `Archivos/` faltan por crear (como dice «Las carpetas compartidas de Archivos», en `../../Configuración.md`).
3. Si en este computador todavía faltan `user.name` o `user.email` en git para este repositorio, aplica la misma regla del paso 2 del Caso 1.

### Caso 4: Proyecto ya conectado (poner al día)

1. Compara los archivos de configuración del proyecto (`AGENTS.md`, `CLAUDE.md`, `.gitignore`, `.ignore`, `.gitattributes`, `.editorconfig`, `.claude/settings.json` y lo que pida su conector) y la estructura de `Bases/` (documentos y secciones nuevas de `../../Plantillas/Bases/`) contra las plantillas vigentes.
2. Muéstrale al Director una lista corta de las diferencias encontradas y qué propones actualizar.
3. Aplica únicamente los cambios que el Director apruebe. Nunca sobrescribas secciones ya llenas en `AGENTS.md` ni modifiques documentos de `Bases/` sin su aprobación explícita.

## 4. Cerrar

1. Si el proyecto tiene `Bases`, comprueba sus citas como dice «Comprobar las citas», en `../../Comunes/Gestión de Bases.md`.
2. Resume en pocas líneas qué caso se detectó, qué se creó o actualizó y qué requisitos o pasos manuales quedaron pendientes (si hubo).
3. Si en los casos 1 o 2 el Director eligió **Proyecto general**, pregúntale si quiere crear ya un subproyecto, como un sitio web o una aplicación, porque casi todos terminan teniendo al menos un sitio web. Dile que también lo puede dejar para después, cuando el proyecto lo necesite. Si dice que sí, sigue enseguida con `../configurar-subproyecto/SKILL.md`: su respuesta vale como si la hubiera invocado.
4. Termina recordándole en una línea que, cuando no sepa qué hacer o qué habilidad usar, puede usar la habilidad `ayuda`.
