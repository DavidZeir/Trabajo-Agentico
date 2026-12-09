# Escritorio .NET

Lo que hace falta saber en las aplicaciones de escritorio hechas con .NET, como las de C#.

## En cada computador

- **El SDK de .NET, en su última versión:** Desde su página, o con `winget install --id Microsoft.DotNet.SDK.[versión] -e`, con el número de la última, que muestra `winget search Microsoft.DotNet.SDK`. Se instala desde un PowerShell como administrador, abierto desde el menú Inicio.

## Cómo empieza el proyecto

Al configurar un proyecto nuevo con `/configurar-proyecto` se crean solo las bases y la estructura del método. La solución de .NET, `package.json`, `Directory.Build.props`, `Programas/verificador.mjs`, `Programas/alistar.mjs` y `Programas/iniciar.mjs` se crean en el primer paso con código, siguiendo «Cómo entra en el primer paso» en `../Comunes/Verificador.md` y `../Comunes/Copias de Trabajo.md`.

La carpeta `Conectores/Escritorio .NET/` trae seis plantillas listas para copiar y adaptar:

- `package.json`: Comandos `npm run verificador`, `npm run alistar` y `npm run iniciar`.
- `Directory.Build.props`: Compilación estricta (`TreatWarningsAsErrors`) y analizadores recomendados generales del SDK de .NET.
- `Plantilla .editorconfig`: Bloque `[*.cs]` para agregar al `.editorconfig` del proyecto (sangría fija para `dotnet format`, reglas modernas recomendadas de C# y excepciones del proyecto de pruebas).
- `Plantilla .gitignore`: Bloque base de .NET (`bin/`, `obj/`, `TestResults/`, archivos `.user` y perfiles de publicación) para agregar al `.gitignore` del proyecto, conservando los bloques de `Plantillas/Plantilla .gitignore`.
- `verificador.mjs`: Verificador en modos `ligero` y `completo`, con revisión de `namespace`, `dotnet format` y aviso de tiempo por informe TRX.
- `alistar.mjs`: Alistamiento de copias de trabajo con copia de recursos fuera de git y `dotnet restore`.

Al crear la solución en el primer paso, corre `dotnet restore` una vez en la carpeta principal antes de ejecutar el Verificador por primera vez. El comando `Programas/iniciar.mjs` se escribe a medida en el primer paso, porque depende de cómo inicie cada aplicación (tipo de ventana, instancia única y aislamiento de perfil).

## Copias de trabajo

### Alistar

- Comprueba los recursos locales que la aplicación necesita en ejecución, como modelos o ejecutables auxiliares. MSBuild puede compilar correctamente aunque un recurso declarado con `None Update` o un comodín falte en el disco. En una copia nueva, verifica el archivo tanto en el proyecto como en la salida que usará la aplicación.
- Cuando el proyecto de pruebas referencia la aplicación y sus auxiliares, restaurar el proyecto de pruebas con `dotnet restore` puede cubrir toda la cadena. Compruébalo en una copia sin restauraciones previas con `dotnet build --no-restore` y `dotnet test --no-restore`. Para esta comprobación, pide un informe TRX nuevo y verifica que indique pruebas ejecutadas. En una copia sin restaurar, el comando de pruebas puede devolver código 0 sin haber ejecutado ninguna.

### Iniciar

- En una aplicación WPF de instancia única, la identidad por copia debe aplicarse al bloqueo de instancia y al canal de instancia única (named pipe) que activa la ventana. El comando puede consultar ese canal para identificar el PID de WPF, comprobar si la ventana está lista y cerrar solo ese proceso. Una segunda invocación debe preservar el registro de la instancia abierta. Un diálogo de primer uso puede estar esperando una respuesta aunque la ventana principal todavía no esté visible.
- Asigna el perfil y los registros de prueba desde el comienzo del proceso. Si una biblioteca nativa extrae archivos con nombres fijos en la carpeta temporal de Windows, dale una carpeta temporal propia a cada proceso. Revisa también las preferencias que escriben fuera del perfil, como el inicio automático de Windows, tanto al guardarlas como al completar el primer uso.
- Si la aplicación registra atajos globales, ten en cuenta también los que solo registra durante una operación. Una combinación puede parecer libre mientras la otra copia está en reposo. Prueba ambas en uso simultáneo y contrasta los registros de cada proceso cuando dos ventanas visualmente iguales puedan superponerse.

## Verificador

- **Compilación estricta y estilo desde el primer paso:** Crea `Directory.Build.props` y agrega el bloque de C# a `.editorconfig` en la primera etapa base, antes de escribir lógica de negocio, para no acumular avisos. En `Directory.Build.props`, activa `<TreatWarningsAsErrors>true</TreatWarningsAsErrors>` para que ningún aviso de compilación ni de analizadores pase en silencio (la IA suele ignorar avisos que no rompen la compilación) y enciende los analizadores recomendados generales que ya trae el SDK de .NET (`<AnalysisLevel>latest-recommended</AnalysisLevel>` y `<EnforceCodeStyleInBuild>true</EnforceCodeStyleInBuild>`). En `.editorconfig`, fija explícitamente `indent_style`, `indent_size` y `tab_width` para que `dotnet format` no mezcle espacios y tabulaciones.
- **Separación de pruebas por `namespace` y corredor:** Crea el proyecto de pruebas con MSTest sobre VSTest (`dotnet new mstest --test-runner VSTest`), ajusta su `TargetFramework` para que coincida con el de la aplicación (por ejemplo `net10.0-windows` en WPF o Windows Forms) y agrégale la referencia al `.csproj` de la aplicación antes de restaurar y verificar. Así el informe TRX con `--logger` y el filtro `Name!~Error arreglado:` de `verificador.mjs` funcionan de fábrica (si usas otro corredor, ajusta ese comando y `FiltroLigero`). Como `dotnet test` filtra por nombre completo (`FullyQualifiedName`) y no por carpeta física, las pruebas de `pesadas/` e `interfaz/` deben declarar su `namespace` correspondiente (por ejemplo `*.Pesadas` y `*.Interfaz`). El `verificador.mjs` comprueba en ambos modos que cada archivo dentro de esas carpetas declare su `namespace`.
- **Modo `ligero`:** Comprueba los `namespace` de las carpetas de pruebas, compila en `Debug` (`dotnet build --no-restore`) y corre las pruebas filtrando por exclusión (`dotnet test --no-build` excluyendo `Pesadas`, `Interfaz` y las pruebas cuyo nombre empiece con «Error arreglado:»). Compilación y pruebas corren como pasos separados en `verificador.mjs` para medir aparte el tiempo de ejecución de las pruebas ligeras (leyendo el informe TRX que genera `dotnet test`) y aplicar el aviso de tiempo de `../Comunes/Verificador.md`.
- **Modo `completo`:** Además de la comprobación de `namespace`, compila todas las configuraciones del proyecto (para cubrir también el código detrás de directivas `#if`), comprueba estilo y analizadores sin modificar archivos con `dotnet format style --verify-no-changes` y `dotnet format analyzers --verify-no-changes` (que se dejan para este modo porque son lentos) y ejecuta todas las pruebas.
- **Archivos protegidos en `AGENTS.md`:** En la subsección «Verificador» del `AGENTS.md` del proyecto (junto a `package.json` y `verificador.mjs`), nombra `Directory.Build.props`, `.editorconfig` y los ajustes de compilación y avisos de los `.csproj` (`TreatWarningsAsErrors`, `NoWarn` y paquetes de analizadores), para que ningún agente los modifique durante un paso.

## Las reglas de estilo

Si el Director usa un bloque propio de `.editorconfig`, se agrega al `.editorconfig` del proyecto. Si además usa un analizador de estilo de C# compilado en DLL de Roslyn (si incluye proyecto de arreglos, compila `Arreglos/ReglasEstiloCSharp.Arreglos.csproj` en `Release` para generar ambas DLL), las DLL se copian en una carpeta del proyecto (por ejemplo `Programas/ReglasEstilo/`), se referencian en `Directory.Build.props` y entran al repositorio como parte de las reglas de estilo del proyecto. Al publicar una copia para terceros con `Copiar.mjs`, esas DLL se incluyen por defecto junto con el resto del código en git. Si no se quieren publicar, se excluyen en la copia pública, se retiran también las referencias `<Analyzer>` de `Directory.Build.props` en esa copia y se comprueba que compila.

## Pruebas enfocadas

En la subsección «Verificador» del `AGENTS.md` del proyecto, las pruebas enfocadas se corren desde la carpeta del proyecto o subproyecto con `dotnet test [Proyecto.Pruebas.csproj] --filter Nombre` para filtrar por clase, `namespace` o nombre de método, o con `--filter "Name~Error arreglado: caso"` cuando se busca por el nombre mostrado en MSTest (donde `--filter` simple puede devolver 0 pruebas con código de salida 0).

## Pruebas de interfaz

En una aplicación de escritorio .NET (como WPF), las pruebas de interfaz se combinan en dos capas para evitar depender de Computer Use en cada cambio:

- **Lógica de pantalla en memoria (`[STAThread]`):** Estados, validaciones, habilitación de controles y flujos que no dependen del render real se prueban en `dotnet test` sobre los ViewModels o controles en un hilo `[STAThread]`, sin abrir ventanas ni interrumpir el escritorio.
- **Extremo a extremo sobre la aplicación real (`FlaUI` / Windows UI Automation):** Para probar flujos completos en la aplicación en ejecución como lo haría el usuario, usa pruebas automáticas en C# con `FlaUI` (sobre Windows UI Automation), preferiblemente con patrones nativos (`InvokePattern`, `ValuePattern`) para presionar botones y escribir sin secuestrar el cursor del mouse. Así corren de forma repetible dentro del Verificador sin gastar IA.
- **Inspección visual y Computer Use:** Reserva las capturas de pantalla de la ventana (para el resumen o inspección del aspecto) y Computer Use solo para lo puramente visual o para interacciones con Windows que UI Automation no alcance a cubrir (como atajos globales o la bandeja del sistema).
