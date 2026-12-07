# Escritorio .NET

Lo que hace falta saber en las aplicaciones de escritorio hechas con .NET, como las de C#.

## En cada computador

- **El SDK de .NET, en su última versión:** Desde su página, o con `winget install --id Microsoft.DotNet.SDK.[versión] -e`, con el número de la última, que muestra `winget search Microsoft.DotNet.SDK`. Se instala desde un PowerShell como administrador, abierto desde el menú Inicio.

## Cómo empieza el proyecto

Al configurar un proyecto nuevo con `/configurar-proyecto` se crean solo las bases y la estructura del método. La solución de .NET, `package.json`, `verificador.mjs` y los comandos `npm run alistar` y `npm run iniciar` se crean en el primer paso con código, siguiendo «Cómo entra en el primer paso» en `../Comunes/Verificador.md` y `../Comunes/Copias de Trabajo.md`.

## Copias de trabajo

### Alistar

- Comprueba los recursos locales que la aplicación necesita en ejecución, como modelos o ejecutables auxiliares. MSBuild puede compilar correctamente aunque un recurso declarado con `None Update` o un comodín falte en el disco. En una copia nueva, verifica el archivo tanto en el proyecto como en la salida que usará la aplicación.
- Cuando el proyecto de pruebas referencia la aplicación y sus auxiliares, restaurar el proyecto de pruebas con `dotnet restore` puede cubrir toda la cadena. Compruébalo en una copia sin restauraciones previas con `dotnet build --no-restore` y `dotnet test --no-restore`. Para esta comprobación, pide un informe TRX nuevo y verifica que indique pruebas ejecutadas. En una copia sin restaurar, el comando de pruebas puede devolver código 0 sin haber ejecutado ninguna.

### Iniciar

- En una aplicación WPF de instancia única, la identidad por copia debe aplicarse al bloqueo de instancia y al canal de instancia única (named pipe) que activa la ventana. El comando puede consultar ese canal para identificar el PID de WPF, comprobar si la ventana está lista y cerrar solo ese proceso. Una segunda invocación debe preservar el registro de la instancia abierta. Un diálogo de primer uso puede estar esperando una respuesta aunque la ventana principal todavía no esté visible.
- Asigna el perfil y los registros de prueba desde el comienzo del proceso. Si una biblioteca nativa extrae archivos con nombres fijos en la carpeta temporal de Windows, dale una carpeta temporal propia a cada proceso. Revisa también las preferencias que escriben fuera del perfil, como el inicio automático de Windows, tanto al guardarlas como al completar el primer uso.
- Si la aplicación registra atajos globales, ten en cuenta también los que solo registra durante una operación. Una combinación puede parecer libre mientras la otra copia está en reposo. Prueba ambas en uso simultáneo y contrasta los registros de cada proceso cuando dos ventanas visualmente iguales puedan superponerse.

## Verificador

- Corre la compilación (`dotnet build --no-restore`) y las pruebas (`dotnet test --no-build`) como pasos separados en `verificador.mjs`, para medir el tiempo de las pruebas ligeras aparte de la compilación.
- En modo `ligero`, mide el tiempo de ejecución de las pruebas ligeras (por ejemplo leyendo el informe TRX que genera `dotnet test`) para aplicar el aviso de tiempo de `../Comunes/Verificador.md`.
- Activa `<TreatWarningsAsErrors>true</TreatWarningsAsErrors>` en `Directory.Build.props` para que ningún aviso de compilación ni de analizadores pase en silencio (la IA suele ignorar avisos que no rompen la compilación).
- Configura los analizadores del proyecto (`Microsoft.CodeAnalysis.NetAnalyzers` con `AnalysisLevel` recomendado, `Microsoft.CodeAnalysis.CSharp.CodeStyle` y, si el proyecto impone reglas de orden o estilo vía `.editorconfig`, `StyleCop.Analyzers`) y compruébalos sin modificar archivos con `dotnet format style --verify-no-changes` y `dotnet format analyzers --verify-no-changes`.
- Usa `dotnet-slopwatch` (`dotnet tool install --global Slopwatch.Cmd`) como control anti-trampas para atrapar atajos con que una IA intenta poner verde el Verificador: pruebas ignoradas o desactivadas con `#if false` (`SW001`), `#pragma warning disable` o `[SuppressMessage]` (`SW002`), bloques `catch` vacíos (`SW003`), `Task.Delay` o `Thread.Sleep` en pruebas (`SW004`), `NoWarn` o devolver `TreatWarningsAsErrors` a `false` en un `.csproj` (`SW005`), y uso de `dynamic` (`SW021`). En proyectos existentes, crea primero la línea base con `slopwatch init` y confirma `.slopwatch/baseline.json` en git para que `slopwatch analyze -d . --fail-on warning` solo bloquee lo nuevo.

## Pruebas de interfaz

En una aplicación de escritorio .NET (como WPF), las pruebas de interfaz se combinan en dos capas para evitar depender de Computer Use en cada cambio:

- **Lógica de pantalla en memoria (`[STAThread]`):** Estados, validaciones, habilitación de controles y flujos que no dependen del render real se prueban en `dotnet test` sobre los ViewModels o controles en un hilo `[STAThread]`, sin abrir ventanas ni interrumpir el escritorio.
- **Extremo a extremo sobre la aplicación real (`FlaUI` / Windows UI Automation):** Para probar flujos completos en la aplicación en ejecución como lo haría el usuario, usa pruebas automáticas en C# con `FlaUI` (sobre Windows UI Automation), preferiblemente con patrones nativos (`InvokePattern`, `ValuePattern`) para presionar botones y escribir sin secuestrar el cursor del mouse. Así corren de forma repetible dentro del Verificador sin gastar IA.
- **Inspección visual y Computer Use:** Reserva las capturas de pantalla de la ventana (para el resumen o inspección del aspecto) y Computer Use solo para lo puramente visual o para interacciones con Windows que UI Automation no alcance a cubrir (como atajos globales o la bandeja del sistema).
