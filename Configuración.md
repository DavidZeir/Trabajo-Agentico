# Configuración

Lo que se hace una sola vez: configurar Trabajo Agéntico en cada computador y empezar cada proyecto. Los procesos de cada día están en `Procesos/`.

## Configurar 'Trabajo Agéntico'

Una sola vez en cada computador. Hay dos modos: el **paquete de habilidades** (recomendado y predeterminado, funciona en Windows, macOS y Linux sin tocar tus reglas globales de IA) y **Trabajo Agéntico Integrado** (opcional, para quien trabaja todo su computador con el método o quiere un único `Agents Personal.md` compartido).

### Requisitos previos (ambos modos)

Si vas a usar el **paquete de habilidades** (Modo 1, recomendado), puedes ir directo a su instalación rápida de una línea más abajo: comprueba qué falta e instala lo necesario automáticamente. Los comandos manuales de esta lista sirven si prefieres instalar cada requisito por tu cuenta o si usas el Modo 2.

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

### Modo 1: Paquete de habilidades (predeterminado y recomendado)

No clona el repositorio a mano, no exige Modo de Programador en Windows para instalarlo (solo hace falta si un proyecto crea enlaces simbólicos para claves en copias de trabajo o carpetas compartidas de `Archivos/`) ni modifica tus reglas globales (`~/.claude/CLAUDE.md`, `~/.codex/AGENTS.md` ni `~/.gemini/`). Tus preferencias quedan en `~/.trabajo-agentico/Preferencias.json`, compartidas entre los tres programas.

#### Instalación rápida (un solo comando)

Comprueba qué tienes ya instalado en el computador, instala solo lo que falte (Git, Node.js 22 o superior, preferiblemente LTS, la directiva de PowerShell en Windows, los comandos de terminal de las plataformas que elijas y el plugin desde `DavidZeir/Trabajo-Agentico`) y te deja listo para la configuración guiada. Si en Linux o en macOS sin Homebrew tu sistema no trae Node.js 22+, te indica desde dónde instalarlo antes de continuar. Ambos archivos son de código abierto y se pueden revisar completos antes de correrlos en [Instalar.ps1](https://github.com/DavidZeir/Trabajo-Agentico/blob/main/Instalar.ps1) e [Instalar.sh](https://github.com/DavidZeir/Trabajo-Agentico/blob/main/Instalar.sh).

- **Windows** (en un PowerShell abierto desde el menú Inicio, sin administrador):
  ```powershell
  irm https://raw.githubusercontent.com/DavidZeir/Trabajo-Agentico/main/Instalar.ps1 | iex
  ```
- **macOS y Linux** (en la Terminal):
  ```bash
  curl -fsSL https://raw.githubusercontent.com/DavidZeir/Trabajo-Agentico/main/Instalar.sh | bash
  ```

#### Instalación manual (paso a paso)

Si prefieres instalar los requisitos previos de arriba por tu cuenta y agregar el plugin a mano desde `DavidZeir/Trabajo-Agentico`, corre los comandos de cada plataforma que uses:

- **Codex/ChatGPT:** En una terminal normal, corre `codex plugin marketplace add DavidZeir/Trabajo-Agentico` y luego `codex plugin add trabajo-agentico@trabajo-agentico`. Para actualizar: `codex plugin marketplace upgrade trabajo-agentico` y luego `codex plugin add trabajo-agentico@trabajo-agentico`.
- **Antigravity/Gemini:** En una terminal normal, corre `agy plugin install https://github.com/DavidZeir/Trabajo-Agentico` (o colócalo en `~/.gemini/config/plugins/`). Para actualizar, vuelve a correr el comando de instalación o actualiza desde Customizations.
- **Claude:** En una sesión o CLI de Claude, corre `/plugin marketplace add DavidZeir/Trabajo-Agentico` y luego `/plugin install trabajo-agentico@trabajo-agentico`. Para actualizar: corre `/plugin marketplace update trabajo-agentico` y luego `claude plugin update trabajo-agentico@trabajo-agentico` en la terminal (o elige **Update now** sobre el plugin instalado desde `/plugin`) y `/reload-plugins` o reinicia la sesión.

#### Primera configuración guiada y desinstalación

1. **Primera configuración guiada:** Abre Codex/ChatGPT, Antigravity/Gemini o Claude y activa la habilidad núcleo (`$trabajo-agentico:trabajo-agentico` o desde `/skills` en Codex/ChatGPT; `/trabajo-agentico` en Antigravity/Gemini y Claude). La IA te pregunta tus suscripciones, revisores y áreas que dominas (`ConocimientosDirector`), crea `~/.trabajo-agentico/Preferencias.json` desde la plantilla correspondiente, lo valida con `Programas/Preferencias/Comprobar.mjs` y comprueba los comandos de terminal de los revisores elegidos. Si además usas varias plataformas y detecta instrucciones personales globales distintas entre ellas, te explica cómo unificarlas manualmente con importaciones nativas y las rutas exactas de tu computador, sin tocar ningún archivo global por su cuenta ni crear enlaces del sistema operativo.

   En `Preferencias.json` se ajustan las siguientes claves: `Modelos` (familia de modelo y razonamiento de Líder, Implementador, RevisorEtapa y RevisorPrincipal en cada plataforma), `Paradas` (momentos en que la IA se detiene a esperarte: `RevisarPruebas`, `AprobarPlan`, `RevisarCadaEtapa` y `AprobarAntesDeSubir`, que siempre permanece activa), `VueltasMáximas` (techo de iteraciones de cada revisor), `PruebasGemelas` (si el Líder corre pruebas gemelas tras cada etapa), `LíneasParaEtapaPropia` (tamaño orientativo para separar una etapa propia), `SugerirMcpDiseño` (si las habilidades de diseño sugieren conectar MCP gratis opcionales) y `ConocimientosDirector` (lista de áreas que dominas, o `[]` si ninguna, para adaptar las explicaciones).
2. **Desinstalar:** Desactiva o desinstala el plugin desde el gestor de cada plataforma. Si además deseas limpiar tus preferencias locales, borra `~/.trabajo-agentico/Preferencias.json` (o toda la carpeta `~/.trabajo-agentico/` si tampoco quieres conservar `Proyectos.md` ni `reglas-personales.mts`). Como el modo paquete nunca toca tus reglas globales ni las guarda ahí, tus instrucciones personales quedan intactas.

### Modo 2: Trabajo Agéntico Integrado (opcional, clon local en Windows)

Pensado para quien trabaja todo su computador con Trabajo Agéntico, desarrolla el método o prefiere un único `AGENTS.md` global siempre cargado con su `Agents Personal.md`. Usa el repositorio `DavidZeir/Trabajo-Agentico-Integrado`:

1. Activar el modo de programador de Windows, que deja crear enlaces simbólicos sin ser administrador. Lo necesitan el enlace del `AGENTS.md` de Codex, los enlaces de las reglas de Antigravity y el de las claves en las copias de trabajo. En Windows 10 está en Configuración, Actualización y seguridad, Para programadores, y en Windows 11, en Configuración, Sistema, Para programadores.

2. Crear la carpeta donde va a quedar Trabajo Agéntico, fuera de OneDrive y de Dropbox.

3. Abrir Claude, Codex o Antigravity en esa carpeta y pegarle este pedido:

   > Clona el repositorio https://github.com/DavidZeir/Trabajo-Agentico-Integrado directamente en esta carpeta, sin crear otra adentro. Pregúntame si tengo `Agents Personal.md`, `reglas-personales.mts` y `Preferencias.json` en la carpeta `Locales/` de otro computador, y si los tengo, espera a que los copie en la de aquí. Si ya tengo `Preferencias.json`, comprueba que incluya las secciones de todas las suscripciones que voy a usar en este computador (por ejemplo `Antigravity` si el archivo venía de antes) y, si falta alguna, agrégala desde la plantilla ajustando sus modelos y revisores sin tocar el resto. Si no tengo `Preferencias.json`, pregúntame qué suscripciones tengo (Claude, Codex o Antigravity, una o varias), y créalo partiendo de la plantilla que aplica: `Plantillas/Preferencias.json` si tengo una sola, que pone los revisores en el mismo programa, o `Plantillas/Preferencias Dos Suscripciones.json` si tengo varias, dejando únicamente las secciones de las suscripciones que sí tengo y apuntando los revisores de cada una a otra suscripción que tenga (para que miren el trabajo con otros ojos). Después pregúntame qué áreas domino (como software, diseño, finanzas, mercadeo, ventas o legal, o ninguna) si `Locales/Preferencias.json` se acaba de crear desde la plantilla, y guarda esa lista en `ConocimientosDirector` (o `[]` si no domino ninguna). Después conéctalo a Claude, Codex y Antigravity: corre `node "Programas/Agents Global/Instalar.mjs"`, que comprueba esas preferencias, construye su `AGENTS.md` y las dos reglas de Antigravity, guarda el `AGENTS.md` que ya tenga Codex, hace el enlace de Codex, los enlaces de reglas de Antigravity en `.gemini\config\rules`, la línea de Claude, los enlaces de cada habilidad en `.claude\skills` y `.codex\skills`, y registra la carpeta de habilidades en `.gemini\config\skills.json`. Ese programa abre una ventana para que yo apruebe lo que va a hacer: espera a que la conteste, y si la ventana no aparece, pídeme que lo corra yo en un PowerShell sin administrador.

   Con eso, las habilidades y las reglas del `AGENTS.md` quedan disponibles en cualquier carpeta del computador. Lo que este paso conecta a Claude, Codex y Antigravity se deshace con `node "Programas/Agents Global/Restaurar.mjs"`, como explica `Programas/Índice.md`.

### Pasos finales (ambos modos)

1. Para evitar que el computador se suspenda por inactividad en medio de un paso, revisar la configuración de cada programa que se use. En Claude de escritorio, activar la opción de mantener el computador despierto. En Codex de escritorio, activar 'Prevent sleep while running' en Configuración → General, disponible por el momento solo en macOS y Linux.

2. Leer `Prácticas del Director.md`: unos consejos cortos para trabajar con el agente principal, que no son parte del método, pero que hacen la diferencia en el día a día.

## Inicio de un proyecto

1. Crear el repositorio en GitHub, privado y vacío: sin README, sin `.gitignore` y sin licencia. Es privado porque las bases y el historial de los pasos van en él. Si algún día quieres compartir el código, se publica una copia sin ellos en otro repositorio, como explica `Plantilla .gitignore`.

2. En el computador crear la carpeta donde va a quedar todo el proyecto, con el nombre del proyecto, que es el que van a usar sus bases. No debe quedar dentro de OneDrive ni de Dropbox, porque sincronizar una carpeta con git da problemas.

3. Abrir Claude, Codex o Antigravity en esa carpeta e invocar `/configurar-proyecto` (o elegir `configurar-proyecto` desde `/skills` en Codex, con la dirección del repositorio si es un proyecto nuevo). La habilidad detecta si se trata de un proyecto nuevo, uno existente que todavía no usa el flujo, uno recién clonado en otro computador o uno ya conectado cuyas plantillas conviene poner al día, revisa los requisitos del computador sin instalar nada y guía el proceso según el tipo de proyecto elegido, con su conector si es de una tecnología que lo tiene. Si es la primera vez en ese computador, git pide entrar a GitHub.

4. Al terminar, revisar el resumen y pedirle a la IA «Prepara los cambios» y «Sube los cambios».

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
