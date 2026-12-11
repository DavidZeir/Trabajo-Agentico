# Verificador

Así se crea el Verificador de un proyecto. Lo crea el primer paso con código del proyecto, junto con los dos comandos de sus copias de trabajo, que explica `./Copias de Trabajo.md`.

## Lo que se crea

En el primer paso con código, el plan incluye crear el Verificador, los registros de la aplicación y los dos comandos de las copias de trabajo, y completar el `AGENTS.md` del proyecto, o el de su subproyecto, con lo técnico que la IA necesita en cada sesión. El `package.json` del Verificador va en la raíz del proyecto o en la de su subproyecto. Si el proyecto usa una tecnología que tiene archivo en `../Conectores/`, se lee antes: dice lo que el proyecto ya trae hecho y lo que cambia para esa tecnología.

La subsección «Verificador» ya viene en la sección de Trabajo Agéntico del `AGENTS.md`, desde la plantilla, o en el de cada subproyecto. Llena lo que tiene entre corchetes dobles, que es dónde van las pruebas de aceptación y cuáles son los archivos del Verificador. Lo demás va después de la línea con la que termina esa sección. Lo que es igual en todos los proyectos, como el modelo del Revisor Principal, se queda en la carpeta de Trabajo Agéntico: no lo copies al proyecto.

## Cómo entra en el primer paso

Cuando un proyecto o un subproyecto de código nuevo todavía no tiene `npm run alistar` ni `npm run verificador`, el Líder sigue este orden dentro de `/realizar-paso`:

- **Primera etapa base:** Una primera etapa crea la estructura mínima del proyecto, `npm run alistar`, `npm run iniciar`, el Verificador y llena las subsecciones «Copias de trabajo» y «Verificador» del `AGENTS.md` (siguiendo `./Copias de Trabajo.md` y el conector de la tecnología en `../Conectores/`, si aplica).
- **Orden con las pruebas de aceptación y las demás etapas:** Si todavía no existe el corredor de pruebas en la rama principal y el paso tiene criterios automatizables, esa primera etapa entrega solo la base y las herramientas (sin implementar aún la funcionalidad del paso). El Líder crea la copia de integración, ejecuta y fusiona esa primera etapa base, escribe y comprueba las pruebas de aceptación en la rama de integración justo después de fusionarla, y luego lanza la etapa o etapas de funcionalidad (que solo esperan esa fusión y luego corren en paralelo o en serie según el plan). Solo si el paso no tiene criterios automatizables puede ir todo en una sola etapa, creando la base al principio y corriendo `npm run alistar` y el Verificador ligero antes de entregarla.
- **Comandos pendientes:** Mientras `npm run alistar` o el Verificador todavía no existan, se omite cada corrida que pida `realizar-paso` hasta que se creen. En cuanto `npm run alistar` exista en una copia donde se omitió, se corre allí antes de la primera comprobación del Verificador.

## Cómo funciona

El Verificador corre, con un solo comando en la raíz del proyecto o en la de su subproyecto:

- El linter, que revisa el estilo del código y los errores comunes.
- La verificación de tipos, que también rechaza lo que no se usa, como con `noUnusedLocals` y `noUnusedParameters` en TypeScript. La de las pruebas tiene su propia configuración, como `pruebas/tsconfig.json`, porque las pruebas usan tipos que el código no tiene, y se corre aparte, porque el programa que corre las pruebas, como vitest, no revisa sus tipos.
- Las pruebas locales de código TypeScript o C# que escribe el Implementador mientras trabaja.
- Las pruebas de interfaz punta a punta, con el navegador de Playwright para las apps web o con FlaUI para las aplicaciones de escritorio.
- Las reglas: programas que revisan la estructura del proyecto, no línea por línea sino cómo se relacionan los archivos, por ejemplo que `src/nucleo` no importe nada de `src/proyecto`. Son las reglas de `AGENTS.md` que un programa puede comprobar.
- Las pruebas de aceptación.

Siempre se corre en uno de sus dos modos, para no esperar las pruebas lentas cada vez:

- **El Verificador ligero, `npm run verificador ligero`:** Corre todo, menos la revisión de los tipos de las pruebas, las pruebas pesadas, las de interfaz y las de errores ya arreglados.
- **El Verificador completo, `npm run verificador completo`:** Corre todo, también la revisión de los tipos de las pruebas, las pesadas, las de interfaz y las de errores. Las habilidades dicen en qué momentos se corre.

**Codex en Windows.** Si Playwright termina las pruebas pero se queda colgado al cerrar el servidor local y confirmas que el entorno restringido bloquea `taskkill`, repite solo la ejecución de las pruebas de interfaz fuera de ese entorno con el permiso correspondiente.

Las pruebas se organizan dentro de `pruebas/` en carpetas por clase (`ligeras/`, `pesadas/` e `interfaz/`, con `aceptacion/` dentro de cada una) y las de errores ya arreglados llevan el prefijo «Error arreglado:» en el nombre, según los criterios de `../skills/limpiar-pruebas/SKILL.md`. Los archivos que no son pruebas y sirven a más de una carpeta, como `tsconfig.json`, van en la raíz de `pruebas/`.

El modo `ligero` filtra por exclusión (excluye las carpetas `pesadas/` e `interfaz/` y las pruebas cuyo nombre empiece con «Error arreglado:»), sin una lista manual que mantener: así, cualquier prueba fuera de las carpetas excluidas igual se corre, y una de error arreglado puede vivir en cualquiera de las tres carpetas porque la carpeta indica el costo o el entorno de ejecución y la marca indica para qué existe la prueba.

La palabra del modo la lee un programa pequeño, como `verificador.mjs`, que corre los pasos del modo pedido uno por uno. Sin la palabra, o con una que no conoce, se detiene y dice los dos modos que hay, en vez de escoger uno por su cuenta. En el modo `ligero`, mide cuánto tarda la ejecución de las pruebas ligeras (sin contar la compilación, el inicio del corredor, el linter ni los tipos) y, si supera su límite (se sugiere empezar con 5 segundos, configurado en `verificador.mjs`), imprime un aviso sin fallar sugiriendo correr `/limpiar-pruebas` o mover las pruebas más lentas a `pesadas/`, listando las 5 más lentas si el corredor entrega los tiempos por prueba.

Las pruebas de interfaz inician su propia copia de la aplicación en un puerto que sale de la ruta de su carpeta, para que varias copias de trabajo las corran al mismo tiempo sin chocar entre ellas ni con la aplicación del Director. Si ese puerto está ocupado, toman el siguiente libre. El puerto se elige una sola vez, al empezar, y se les pasa en una variable de entorno a los procesos que corren las pruebas, porque cada uno vuelve a leer la configuración. Las de Firefox corren en un solo proceso, una tras otra, porque cada proceso inicia su propio Firefox con un perfil nuevo, y varios a la vez saturan el disco. Además, si una de Firefox falla, se repite una vez, porque en su primer minuto Firefox a veces pasa del límite de tiempo. En Playwright, eso es `workers: 1` y `retries: 1` en el proyecto de Firefox. Las de Chromium y WebKit no se repiten.

El programa que corre los modos, como `verificador.mjs`, la configuración de las pruebas de interfaz, como `playwright.config.ts`, y la de los tipos de las pruebas, como `pruebas/tsconfig.json`, también son archivos del Verificador: cambiándolos se puede saltar una prueba, así que la subsección «Verificador» del `AGENTS.md` los nombra con los demás.

El Verificador es único para cada proyecto, o para cada subproyecto, y va dentro del proyecto, pero se puede apuntar al de un proyecto grande reciente para inspiración, no para contenido.

Solo comprueba, nunca modifica el código: el arreglo automático del linter lo corre el Implementador mientras trabaja. Las reglas de estilo de `../skills/trabajo-agentico/SKILL.md` que un programa puede comprobar van también como reglas del linter, con mensajes que dicen cómo arreglar lo que se rompió, y casi todas se arreglan solas con el arreglo automático. En `../skills/trabajo-agentico/SKILL.md` se quedan todas: el linter solo comprueba que se cumplieron.

Si el proyecto tiene interfaz, lleva además reglas de diseño:

- **En un solo lugar:** Los colores, las fuentes, los pesos, los tamaños de letra, los interlineados, los redondeados, los bordes, los espacios y las sombras se definen una sola vez, en el lugar que use su tecnología, como las variables de CSS o los recursos de XAML.
- **Nada a mano:** La regla rechaza esos valores escritos a mano en los demás archivos de estilos y en las plantillas, y dice dónde están y qué hacer, para que la IA no invente.
- **Los espacios:** Valen además los números más pequeños que el primer escalón y un ajuste fino de menos que eso sobre un solo escalón. Nada se multiplica ni se divide, salvo multiplicación por -1.
- **Iguales a las bases:** Cada uno se compara con la fila de su mismo nombre en `Diseño.md`, si las bases ya tienen sus valores. Lo demás de ese documento no cuenta.
- **Los anchos:** El del contenido también se compara con su fila. Los demás, como el de un campo de un formulario, son propios de cada elemento y se escriben con su número, sin variable.
- **Un valor nuevo:** Si hace falta un valor que la marca no tiene, el mensaje le dice a la IA que se lo pida al Director, sin agregarlo ella, porque los cambios en las bases los aprueba él.

También lleva una prueba de contraste: abre cada pantalla en cada tema y falla si un texto queda por debajo de 2,5 a 1, o de 2 a 1 si es grande. Cada proyecto puede cambiar esos límites.

El `AGENTS.md` del proyecto dice estas reglas, para que la IA las siga desde que programa, y no solo cuando el Verificador las rechaza. Si el conector de la tecnología las trae, ya están, y si no, se escriben en el proyecto. El Director las puede quitar si no las quiere.

Las reglas generales de cada lenguaje y las propias de un tipo de proyecto no están en Trabajo Agéntico: las trae la tecnología del proyecto, como dice su archivo de `../Conectores/`, o se escriben en el proyecto. Si el Director tiene reglas de estilo en `~/.trabajo-agentico/` (como `~/.trabajo-agentico/reglas-estilo.mts`), se copian en el proyecto (por ejemplo `Programas/reglas-estilo.mts`) y entran al repositorio con el resto del Verificador. El linter las carga si el archivo existe.
