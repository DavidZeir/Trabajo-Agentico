# Configuración

Lo que se hace una sola vez: configurar Trabajo Agéntico en cada computador y empezar cada proyecto. Los procesos de cada día están en `Procesos/`.

## Configurar 'Trabajo Agéntico'

Una sola vez en cada computador. El modo predeterminado y recomendado es el **paquete de habilidades**, para Windows, macOS y Linux.

### Instalación rápida (recomendada)

1. **Correr el instalador de una sola línea:**
   - **Windows:** Presiona la tecla Windows (o haz clic en **Inicio**), escribe **PowerShell**, ábrelo normal (sin elegir «Ejecutar como administrador», y nunca desde la terminal interna de una app de IA), pega este comando y presiona **Enter**:
     ```powershell
     irm https://raw.githubusercontent.com/DavidZeir/Trabajo-Agentico/main/Instalar.ps1 | iex
     ```
   - **macOS y Linux:** Abre la aplicación **Terminal** (en macOS presiona `Cmd + Espacio`, escribe **Terminal** y pulsa **Enter**. En Linux presiona `Ctrl + Alt + T` o búscala en el menú de aplicaciones), pega este comando y presiona **Enter**:
     ```bash
     curl -fsSL https://raw.githubusercontent.com/DavidZeir/Trabajo-Agentico/main/Instalar.sh | bash
     ```

   El instalador comprueba qué ya tienes en el computador e instala solo lo que falte (Git, Node.js 22 o superior, preferiblemente LTS, la directiva de PowerShell en Windows, los comandos de terminal de los programas de IA que elijas y el plugin desde `DavidZeir/Trabajo-Agentico`). Si en Linux o en macOS sin Homebrew tu sistema no trae Node.js 22+, te indica desde dónde instalarlo antes de continuar. No clona el repositorio a mano, no exige Modo de Programador en Windows para instalarlo (solo hace falta si un proyecto crea enlaces simbólicos para claves en copias de trabajo o carpetas compartidas de `Archivos/`) ni toca tus reglas globales de IA (`~/.codex/AGENTS.md`, `~/.gemini/` ni `~/.claude/CLAUDE.md`). Tus preferencias quedan en `~/.trabajo-agentico/Preferencias.json`, compartidas entre los tres programas. Ambos instaladores son de código abierto y se pueden revisar completos antes de correrlos en [Instalar.ps1](https://github.com/DavidZeir/Trabajo-Agentico/blob/main/Instalar.ps1) e [Instalar.sh](https://github.com/DavidZeir/Trabajo-Agentico/blob/main/Instalar.sh).

2. **Primera configuración guiada:** Si todavía no tienes la aplicación de Codex/ChatGPT, Antigravity/Gemini o Claude instalada en el computador, descárgala desde su página. Si todavía no has iniciado sesión en el comando de terminal de algún revisor (`codex`, `agy` o `claude`), ábrelo una vez antes de continuar. Abre Codex/ChatGPT, Antigravity/Gemini o Claude y activa la habilidad núcleo (`$trabajo-agentico:trabajo-agentico` o desde `/skills` en Codex/ChatGPT; `/trabajo-agentico` en Antigravity/Gemini y Claude). La IA te pregunta tus suscripciones, revisores y áreas que dominas (`ConocimientosDirector`), crea `~/.trabajo-agentico/Preferencias.json` desde la plantilla correspondiente, lo valida con `Programas/Preferencias/Comprobar.mjs` y comprueba los comandos de terminal de los revisores elegidos. Si además usas varios de esos programas y detecta instrucciones personales globales distintas entre ellos, te explica cómo unificarlas manualmente con importaciones nativas y las rutas exactas de tu computador, sin tocar ningún archivo global por su cuenta ni crear enlaces del sistema operativo.

   En `Preferencias.json` se ajustan las siguientes claves: `Modelos` (familia de modelo y razonamiento de Líder, Implementador, RevisorEtapa y RevisorPrincipal en cada programa), `Paradas` (momentos en que la IA se detiene a esperarte: `RevisarPruebas`, `AprobarPlan`, `RevisarCadaEtapa` y `AprobarAntesDeSubir`, que siempre permanece activa), `VueltasMáximas` (techo de iteraciones de cada revisor), `PruebasGemelas` (si el Líder corre pruebas gemelas tras cada etapa), `LíneasParaEtapaPropia` (tamaño orientativo para separar una etapa propia), `SugerirMcpDiseño` (si las habilidades de diseño sugieren conectar MCP gratis opcionales) y `ConocimientosDirector` (lista de áreas que dominas, o `[]` si ninguna, para adaptar las explicaciones).

3. **Pasos finales:** Revisa «Pasos finales (ambos modos)» más abajo.

**Actualizar o desinstalar el paquete:**

- **Actualizar:** Vuelve a correr el instalador de una línea, o actualiza a mano en cada programa:
  - **Codex/ChatGPT:** `codex plugin marketplace upgrade trabajo-agentico` y luego `codex plugin add trabajo-agentico@trabajo-agentico`.
  - **Antigravity/Gemini:** `agy plugin install https://github.com/DavidZeir/Trabajo-Agentico` (o actualiza desde Customizations).
  - **Claude:** `/plugin marketplace update trabajo-agentico`, luego `claude plugin update trabajo-agentico@trabajo-agentico` en la terminal (o elige **Update now** desde `/plugin`) y `/reload-plugins` o reinicia la sesión.
- **Desinstalar:** Desactiva o desinstala el plugin desde el gestor de cada programa. Si además deseas limpiar tus preferencias locales, borra `~/.trabajo-agentico/Preferencias.json` (o toda la carpeta `~/.trabajo-agentico/` si tampoco quieres conservar `Proyectos.md` ni `reglas-estilo.mts`). Como el modo paquete nunca toca tus reglas globales ni las guarda ahí, tus instrucciones personales quedan intactas.

### Instalación manual (paso a paso)

Si prefieres instalar cada requisito por tu cuenta en vez de usar el instalador rápido (o si vas a usar el modo avanzado de abajo):

#### Requisitos previos

Con una sola suscripción (de Codex/ChatGPT, Antigravity/Gemini o Claude) se instala solo lo de ese programa. En Windows, todo se instala desde un PowerShell abierto desde el menú Inicio, como administrador o sin administrador según diga cada programa, y nunca desde la terminal de una app de Codex/ChatGPT, Antigravity/Gemini o Claude. Esas apps pueden guardar dentro de su propio paquete lo que se instala desde sus terminales, dejando copias escondidas que el resto de Windows no ve y que se borran si la app se reinstala.

- **Git:** En Windows (PowerShell como administrador), con `winget install --id Git.Git -e`, o desde su página.
- **Node.js, 22 o superior (se recomienda versión LTS):** En Windows (PowerShell como administrador), con `winget install --id OpenJS.NodeJS.LTS -e`, o desde su página. Trae `npm`, con el que se instalan los comandos de Codex/ChatGPT y Claude y se corren los Verificadores de los proyectos. Después de instalarlo hay que abrir una terminal nueva para que encuentre `npm`.
- **Las aplicaciones de Codex/ChatGPT, Antigravity/Gemini o Claude:** Desde sus páginas de descarga.
- **La directiva de ejecución de PowerShell (solo Windows):** En un PowerShell sin administrador, con `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`. Sin este cambio PowerShell no deja usar `npm`, `codex`, `claude` ni los Verificadores. Se deshace con `Set-ExecutionPolicy -Scope CurrentUser Undefined`.
- **Los comandos de terminal de Codex/ChatGPT, Antigravity/Gemini y Claude:** Hacen falta además de las aplicaciones, porque con ellos se llama a los revisores. Se instalan en un PowerShell o terminal sin administrador:
  - **Codex/ChatGPT:** Con `npm install -g @openai/codex@latest` (y con el mismo comando se actualiza).
  - **Antigravity/Gemini:** En Windows (PowerShell) con `irm https://antigravity.google/cli/install.ps1 | iex`, y en macOS o Linux con `curl -fsSL https://antigravity.google/cli/install.sh | bash` (se actualiza con `agy update`). Después de instalarlo hay que abrir una terminal nueva para que encuentre `agy`.
  - **Claude:** Con `npm install -g @anthropic-ai/claude-code@latest` (y con el mismo comando se actualiza).
  Después, cada uno se abre una vez (`codex`, `agy` o `claude`) para iniciar sesión, y si ya la tiene de su app, no la pide. Para verificar que funcionan, se le pide a la app principal que les haga una pregunta corta a los comandos instalados.
- **MarkText:** Es opcional, y sirve para leer los `.md` con su formato.
- **Lo de cada tecnología:** Lo que solo necesitan los proyectos de una tecnología, como el SDK de un lenguaje, la sesión de un servicio o los navegadores de Playwright, está en el archivo de esa tecnología en `Conectores/`. Se instala la primera vez que se trabaja en uno de esos proyectos en este computador.

Si elegiste **Trabajo Agéntico Integrado**, salta directo a la sección **Modo avanzado** más abajo en vez de instalar el plugin.

#### Instalar el plugin a mano

Con los requisitos previos listos, agrega el plugin desde `DavidZeir/Trabajo-Agentico` en cada programa que uses, sigue el paso 2 (**Primera configuración guiada**) de arriba y termina con **Pasos finales (ambos modos)**:

- **Codex/ChatGPT:** En una terminal normal, corre `codex plugin marketplace add DavidZeir/Trabajo-Agentico` y luego `codex plugin add trabajo-agentico@trabajo-agentico`.
- **Antigravity/Gemini:** En una terminal normal, corre `agy plugin install https://github.com/DavidZeir/Trabajo-Agentico` (o colócalo en `~/.gemini/config/plugins/`).
- **Claude:** En una sesión o CLI de Claude, corre `/plugin marketplace add DavidZeir/Trabajo-Agentico` y luego `/plugin install trabajo-agentico@trabajo-agentico`.

### Modo avanzado: Trabajo Agéntico Integrado (opcional, clon local en Windows)

Pensado para quien trabaja todo su computador con Trabajo Agéntico, desarrolla el método o prefiere un único `AGENTS.md` global siempre cargado con su `Agents Personal.md`. Requiere los mismos requisitos previos de la instalación manual y usa el repositorio `DavidZeir/Trabajo-Agentico-Integrado`:

1. Activar el modo de programador de Windows, que deja crear enlaces simbólicos sin ser administrador. Lo necesitan el enlace del `AGENTS.md` de Codex, los enlaces de las reglas de Antigravity y el de las claves en las copias de trabajo. En Windows 10 está en Configuración, Actualización y seguridad, Para programadores, y en Windows 11, en Configuración, Sistema, Para programadores.

2. Crear la carpeta donde va a quedar Trabajo Agéntico, fuera de OneDrive y de Dropbox.

3. Abrir Codex/ChatGPT, Antigravity/Gemini o Claude en esa carpeta y pegarle este pedido:

   > Clona el repositorio https://github.com/DavidZeir/Trabajo-Agentico-Integrado directamente en esta carpeta, sin crear otra adentro. Pregúntame si tengo `Agents Personal.md`, `reglas-estilo.mts`, `Preferencias.json` (y, si trabajo con C#, `ReglasEstiloCSharp/` y `Plantilla .editorconfig`) en la carpeta `Locales/` de otro computador, y si los tengo, espera a que los copie en la de aquí. Si ya tengo `Preferencias.json`, comprueba que incluya las secciones de todas las suscripciones que voy a usar en este computador (por ejemplo `Antigravity` si el archivo venía de antes) y, si falta alguna, agrégala desde la plantilla ajustando sus modelos y revisores sin tocar el resto. Si no tengo `Preferencias.json`, pregúntame qué suscripciones tengo (Claude, Codex o Antigravity, una o varias), y créalo partiendo de la plantilla que aplica: `Plantillas/Preferencias.json` si tengo una sola, que pone los revisores en el mismo programa, o `Plantillas/Preferencias Dos Suscripciones.json` si tengo varias, dejando únicamente las secciones de las suscripciones que sí tengo y apuntando los revisores de cada una a otra suscripción que tenga (para que miren el trabajo con otros ojos). Al elegir los revisores, explícame qué proveedores recibirán información de mis proyectos, qué información podrán recibir y qué queda excluido, según la regla «Revisiones entre proveedores de IA» de `Plantillas/Agents Global.md`. Confirma conmigo esa autorización al elegirlos. Después pregúntame qué áreas domino (como software, diseño, finanzas, mercadeo, ventas o legal, o ninguna) si `Locales/Preferencias.json` se acaba de crear desde la plantilla, y guarda esa lista en `ConocimientosDirector` (o `[]` si no domino ninguna). Después conéctalo a Claude, Codex y Antigravity: corre `node "Programas/Agents Global/Instalar.mjs"`, que comprueba esas preferencias, construye su `AGENTS.md` y las dos reglas de Antigravity, guarda el `AGENTS.md` que ya tenga Codex, hace el enlace de Codex, los enlaces de reglas de Antigravity en `.gemini\config\rules`, la línea de Claude, los enlaces de cada habilidad en `.claude\skills` y `.codex\skills`, y registra la carpeta de habilidades en `.gemini\config\skills.json`. Ese programa abre una ventana para que yo apruebe lo que va a hacer: espera a que la conteste, y si la ventana no aparece, pídeme que lo corra yo en un PowerShell sin administrador.

   Con eso, las habilidades y las reglas del `AGENTS.md` quedan disponibles en cualquier carpeta del computador. Lo que este paso conecta a Codex/ChatGPT, Antigravity/Gemini y Claude se deshace con `node "Programas/Agents Global/Restaurar.mjs"`, como explica `Programas/Índice.md`. Al terminar, revisa **Pasos finales (ambos modos)**.

### Pasos finales (ambos modos)

1. Para evitar que el computador se suspenda por inactividad en medio de un paso, revisar la configuración de cada programa que se use. En Codex de escritorio, activar 'Prevent sleep while running' en Configuración → General, disponible por el momento solo en macOS y Linux. En Claude de escritorio, activar la opción de mantener el computador despierto.

2. Leer `Prácticas del Director.md`: unos consejos cortos para trabajar con el agente principal, que no son parte del método, pero que hacen la diferencia en el día a día.

## Inicio de un proyecto

1. En el computador, crea la carpeta donde va a quedar todo el proyecto, con el nombre del proyecto, que es el que van a usar sus bases. No debe quedar dentro de OneDrive ni de Dropbox, porque sincronizar una carpeta con git da problemas.

2. Abre Codex/ChatGPT, Antigravity/Gemini o Claude en esa carpeta e invoca `/configurar-proyecto` (o elige `configurar-proyecto` desde `/skills` en Codex/ChatGPT). La habilidad te guía paso a paso para elegir si empiezas solo en este computador o conectado a un repositorio privado de GitHub (y cómo crearlo o iniciar sesión), copia las plantillas del método y configura el conector si el proyecto usa una tecnología con conector propio. Si ya creaste un repositorio privado y vacío en GitHub (sin README, `.gitignore` ni licencia, porque las bases entran a git), puedes pegarle su dirección desde el principio.

3. En un proyecto nuevo, la instalación inicial ya queda confirmada en tu computador. Revisa el resumen y, si quedan cambios por guardar, dile a la IA «Prepara los cambios». Si conectaste GitHub, dile «Sube los cambios» cuando quieras subirlos. Si trabajas solo en tu computador, confirma los cambios que preparaste.

Desde ahí, las sesiones se abren siempre en la carpeta del proyecto. Si «El propósito» de `Justificación.md` quedó para después, es la primera idea que conviene incluir, con `/incluir-idea`.

La carpeta `Archivos/` de cada proyecto queda fuera de git: cada Director tiene la suya en su computador. Si sus archivos se comparten con otras personas o se usan en varios computadores, algunas de sus carpetas pueden ser enlaces a carpetas compartidas de un servicio como Dropbox u OneDrive, que pone los permisos de cada persona. Cómo se enlazan está en «Las carpetas compartidas de Archivos», más abajo, y el `Índice.md` de la carpeta sugiere un orden para ella.

Si el proyecto ya existía, si solo se clona en otro computador o si cambian las plantillas o el conector de Trabajo Agéntico, se usa la misma habilidad `/configurar-proyecto` en la carpeta del proyecto: detecta el caso, respeta lo que ya existe y propone solo lo que falta o cambió, sin sobrescribir las bases sin aprobación del Director.

## Las carpetas compartidas de Archivos

Una carpeta de `Archivos/` puede ser un enlace a una carpeta compartida de un servicio como Dropbox u OneDrive, como explica el `Índice.md` de esa carpeta. El enlace se crea en cada computador, porque cada persona tiene la carpeta compartida en un lugar distinto: la IA le pregunta al Director dónde está y crea el enlace. En Windows, con el modo de programador activo y sin administrador:

```
cmd /c mklink /D "Archivos\[Nombre]" "[Ruta de la carpeta compartida en este computador]"
```

- **Se anota en `Fuera de Git.md`:** Cada carpeta enlazada, con su nombre en el servicio y no con su ruta, que cambia en cada computador.
- **Disponible sin conexión:** Cada carpeta que se enlaza se marca así en el servicio, para que la IA siempre encuentre sus archivos en el computador.
- **Para quitar un enlace:** Se borra solo el enlace, con `cmd /c rmdir "Archivos\[Nombre]"`, sin `/s`, que no toca lo que hay en la carpeta compartida.
