# Web Estática

Lo que hace falta saber en sitios web estáticos hechos con HTML, CSS y JavaScript sencillo, sin servidor de aplicación ni dependencias pesadas (portadas, portafolios, sitios informativos y proyectos de prueba).

## En cada computador

- **Git y Node.js 22 o superior:** Los mismos requisitos base de `Configuración.md`. No hace falta instalar compiladores, bases de datos ni cuentas en la nube para desarrollar y comprobar el sitio en local.
- **Playwright (solo si el proyecto agrega pruebas en navegador):** No se instala por defecto. Si un paso posterior necesita comprobar comportamiento visual o interactivo en un navegador real, el Director instala Playwright cuando haga falta.

## Cómo empieza el proyecto

Al configurar el proyecto con `/configurar-proyecto` se crean solo las bases y la estructura del método (se puede trabajar con git local, sin repositorio remoto en GitHub si es un proyecto de prueba). La carpeta del sitio (por ejemplo `sitio/` o `public/`), `package.json`, `verificador.mjs` y los comandos `npm run alistar` y `npm run iniciar` se crean en el primer paso con código, siguiendo «Cómo entra en el primer paso» en `../Comunes/Verificador.md` y `../Comunes/Copias de Trabajo.md`.

## Copias de trabajo

### Alistar

- `npm run alistar` comprueba que la carpeta del sitio y los archivos base existan en la copia de trabajo. Si el proyecto no tiene dependencias en `package.json`, termina sin instalar nada; si más adelante agrega dependencias (por ejemplo un linter o Playwright), corre `npm ci`.

### Iniciar

- `npm run iniciar` inicia un servidor HTTP estático liviano escrito con los módulos nativos de Node (`node:http`, `node:fs`, `node:path`), sin paquetes externos, sirviendo la carpeta del sitio en un puerto libre derivado de la ruta de la copia de trabajo (como pide `../Comunes/Copias de Trabajo.md`). Así varias copias de trabajo y las pruebas pueden correr en paralelo sin chocar.

## Verificador

El primer paso con código crea `verificador.mjs` en la raíz del proyecto (o del subproyecto) con los dos modos obligatorios (`npm run verificador ligero` y `npm run verificador completo`), conservando la separación común de `../Comunes/Verificador.md` y deteniéndose con error claro si falta el modo o no se reconoce:

- **Modo `ligero`:** Corre las pruebas ligeras del proyecto (excluyendo `pesadas/`, `interfaz/` y pruebas con prefijo «Error arreglado:») y además comprueba, sin levantar navegador, que los archivos HTML principales existan y no estén vacíos, que no haya rutas locales rotas en enlaces (`href`), imágenes (`src`), hojas de estilo ni scripts, que el CSS y el JS no tengan errores de sintaxis básicos, y que los estilos respeten las reglas de diseño (centralizando variables en un solo lugar sin valores visuales sueltos escritos a mano y, cuando el documento `Diseño.md` aplicable del proyecto o subproyecto ya tenga valores aprobados, comparándolos con él).
- **Modo `completo`:** Corre todo lo del modo `ligero`, inicia el servidor local en su puerto propio, comprueba que las páginas y recursos principales respondan con estado 200 sin errores y ejecuta el resto de pruebas del proyecto (pruebas de aceptación en Node sobre el HTML servido, y pruebas de interfaz o contraste con Playwright solo si el proyecto ya lo incorporó), cerrando siempre el servidor al terminar.
- **Sin Playwright por defecto:** Para mantener este conector liviano y sin instalaciones pesadas, mientras el proyecto no incorpore Playwright se omiten las pruebas de contraste en navegador y las capturas automáticas en implementación, revisión de etapa y resumen: el Director revisa el aspecto visual abriendo el sitio en su navegador con `npm run iniciar`, y esa excepción queda anotada en el `AGENTS.md` del proyecto (o del subproyecto). Si un paso requiere comprobar interactividad o aspecto en navegador real, el Director decide si instala Playwright.
