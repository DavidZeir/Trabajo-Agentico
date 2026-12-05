# Configuración

Lo que se hace una sola vez: configurar Trabajo Agéntico en cada computador y empezar cada proyecto. Los procesos de cada día están en `Procesos/`.

## Configurar 'Trabajo Agéntico'

Una sola vez en cada computador.

1. Instalar los programas. Con una sola suscripción, de Claude o de Codex, se instala solo lo de ese programa. Todo se instala desde un PowerShell abierto desde el menú Inicio, como administrador o sin administrador, según diga cada programa, y nunca desde la terminal de una app de Claude o de Codex. Esas apps guardan dentro de su propio paquete lo que se instala desde sus terminales, y eso deja copias escondidas que el resto de Windows no ve y que se borran si la app se reinstala.

   - **Git:** En un PowerShell como administrador, con `winget install --id Git.Git -e`, o desde su página.
   - **Node.js, en su versión LTS:** En un PowerShell como administrador, con `winget install --id OpenJS.NodeJS.LTS -e`, o desde su página. Trae `npm`, con el que se instalan los comandos de Claude y de Codex y se corren los Verificadores de los proyectos. Después de instalarlo hay que abrir un PowerShell nuevo, para que encuentre `npm`.
   - **Las aplicaciones de Claude y de Codex:** Desde sus páginas de descarga.
   - **La directiva de ejecución de PowerShell:** En un PowerShell sin administrador, con `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`. Windows viene con una que no deja correr scripts, y sin este cambio PowerShell no deja usar `npm`, `claude`, `codex` ni los Verificadores. Solo cambia en el usuario, deja correr los scripts del computador y les sigue pidiendo firma a los que vienen de internet. Se deshace con `Set-ExecutionPolicy -Scope CurrentUser Undefined`.
   - **Los comandos de terminal de Claude y de Codex:** Hacen falta además de las aplicaciones, porque con ellos se llama a los revisores. Se instalan en un PowerShell sin administrador, porque quedan en la carpeta del usuario, con `npm install -g @anthropic-ai/claude-code@latest` y `npm install -g @openai/codex@latest`, y con los mismos comandos se actualizan. Después, cada uno se abre una vez en ese PowerShell, con `claude` y `codex`, para iniciar sesión, y si ya la tiene de su app, no la pide. Para verificar que funcionan, se le pide a la app de Claude o de Codex que les haga una pregunta corta a los dos. No sirven los que traen las aplicaciones, porque viven en carpetas internas que cambian con cada actualización y no tienen la sesión iniciada en la terminal.
   - **MarkText:** Es opcional, y sirve para leer los `.md` con su formato.
   - **Lo de cada tecnología:** Lo que solo necesitan los proyectos de una tecnología, como el SDK de un lenguaje, la sesión de un servicio o los navegadores de Playwright, está en el archivo de esa tecnología en `Conectores/`. Se instala la primera vez que se trabaja en uno de esos proyectos en este computador.

2. Activar el modo de programador de Windows, que deja crear enlaces simbólicos sin ser administrador. Lo necesitan el enlace del `AGENTS.md` de Codex y el de las claves en las copias de trabajo. En Windows 10 está en Configuración, Actualización y seguridad, Para programadores, y en Windows 11, en Configuración, Sistema, Para programadores.

3. Crear la carpeta donde va a quedar Trabajo Agéntico, fuera de OneDrive y de Dropbox.

4. Abrir Claude o Codex en esa carpeta y pegarle este pedido, con la cuenta de GitHub donde está Trabajo Agéntico:

   > Clona el repositorio https://github.com/DavidZeir/Trabajo-Agentico directamente en esta carpeta, sin crear otra adentro. Pregúntame si tengo `Agents Personal.md`, `reglas-personales.mts` y `Preferencias.json` en la carpeta `Locales/` de otro computador, y si los tengo, espera a que los copie en la de aquí. Si no tengo `Preferencias.json`, pregúntame si tengo una sola suscripción, de Claude o de Codex, o las dos, y créalo copiando tal cual la plantilla que aplica: `Plantillas/Preferencias.json` si tengo una sola, que pone los revisores en el mismo programa, o `Plantillas/Preferencias Dos Suscripciones.json` si tengo las dos, que los pone en la otra empresa, para que miren el trabajo con otros ojos. Después pregúntame qué áreas domino (como software, diseño, finanzas, mercadeo, ventas o legal, o ninguna) si `Locales/Preferencias.json` se acaba de crear desde la plantilla, y guarda esa lista en `ConocimientosDirector` (o `[]` si no domino ninguna). Después conéctalo a Claude y a Codex: corre `node "Programas/Agents Global/Instalar.mjs"`, que comprueba esas preferencias, construye su `AGENTS.md`, guarda el que ya tenga el computador, hace el enlace de Codex y la línea de Claude, y enlaza cada habilidad en `.claude\skills` y en `.codex\skills`. Ese programa abre una ventana para que yo apruebe lo que va a hacer: espera a que la conteste, y si la ventana no aparece, pídeme que lo corra yo en un PowerShell sin administrador.

   Con eso, las habilidades y las reglas del `AGENTS.md` quedan disponibles en cualquier carpeta del computador. Lo que este paso conecta a Claude y a Codex se deshace con `node "Programas/Agents Global/Restaurar.mjs"`, como explica `Programas/Índice.md`.

5. Para evitar que el computador se suspenda por inactividad en medio de un paso, revisar la configuración de cada programa que se use. En Claude de escritorio, activar la opción de mantener el computador despierto. En Codex de escritorio, activar 'Prevent sleep while running' en Configuración → General, disponible por el momento solo en macOS y Linux.

6. Leer `Prácticas del Director.md`: unos consejos cortos para trabajar con el agente principal, que no son parte del método, pero que hacen la diferencia en el día a día.

## Inicio de un proyecto

1. Crear el repositorio en GitHub, privado y vacío: sin README, sin `.gitignore` y sin licencia. Es privado porque las bases y el historial de los pasos van en él. Si algún día quieres compartir el código, se publica una copia sin ellos en otro repositorio, como explica `Plantilla .gitignore`.

2. En el computador crear la carpeta donde va a quedar todo el proyecto, con el nombre del proyecto, que es el que van a usar sus bases. No debe quedar dentro de OneDrive ni de Dropbox, porque sincronizar una carpeta con git da problemas.

3. Abrir Claude o Codex en esa carpeta e invocar `/configurar-proyecto` (con la dirección del repositorio si es un proyecto nuevo). La habilidad detecta si se trata de un proyecto nuevo, uno existente que todavía no usa el flujo, uno recién clonado en otro computador o uno ya conectado cuyas plantillas conviene poner al día, revisa los requisitos del computador sin instalar nada y guía el proceso según el tipo de proyecto elegido, con su conector si es de una tecnología que lo tiene. Si es la primera vez en ese computador, git pide entrar a GitHub.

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
