# Web Core

Lo que hace falta saber en los proyectos web hechos desde Web Core, la plantilla de TypeScript y Cloudflare.

## Cómo se empieza un proyecto

La web es un subproyecto, incluso si es lo único que se va a construir. Usa `Web/` para el sitio y `Bases/Web/` para sus documentos, salvo que el Director indique otra ruta. El repositorio de git y las bases del proyecto quedan en la raíz.

- **Desde `/configurar-proyecto`:** Si el Director eligió Web Core, configura la raíz como proyecto general. Al cierre, pasa directamente a `../skills/configurar-subproyecto/SKILL.md` con la ruta y la tecnología ya elegidas.
- **Desde `/configurar-subproyecto`:** Si el sitio ya existe, conserva sus archivos y servicios. Para un sitio nuevo, sigue `Crear un sitio.md` de [Web Core Público](https://github.com/DavidZeir/Web-Core). Si falta el clon, créalo fuera del destino. Pasa a `Programas/crear-proyecto.mts` la ruta absoluta de la carpeta del sitio dentro del proyecto actual. Solo esa carpeta debe estar vacía. El generador deja allí `AGENTS.md`, `CLAUDE.md` y `.gitignore`.
- **Los comandos:** Ejecuta los del sitio desde la carpeta de la web y los del worker desde la suya.
- **La marca:** En `Web/Programas/reglas-diseno-proyecto.mts` declara `export const DocumentoDeDiseño = "../Bases/Diseño.md";`. La ruta se calcula desde la carpeta del sitio. La regla compara los valores de las tablas con las variables del mismo nombre en `static/css/global.css` a medida que se llenan.

## En cada computador

- **La sesión de Cloudflare:** Compruébala con `cf auth whoami`. Si falta, inicia sesión con `cf auth login`. Desde la carpeta del worker, después de instalar las dependencias, usa `npx cf` para ejecutar la versión del proyecto.
- **Los navegadores de Playwright:** Los baja el Director desde un PowerShell sin administrador, con `cd [carpeta del worker]` y después `npx playwright install chromium firefox webkit`. Se vuelven a bajar cuando cambia la versión de Playwright.

## Lo que el proyecto ya trae

- **Los comandos de las copias de trabajo:** `alistar.mjs` e `iniciar.mjs` sirven sin cambios en cualquier proyecto de Web Core, así que no hay que crearlos.
- **El Verificador:** `Programas/verificador.mjs` y las reglas de estructura, `Programas/reglas-plantilla.mts`, ya vienen hechos. Los scripts `verificador` y `reglas` del `package.json` del worker los abren en la carpeta del worker, donde están sus herramientas. En modo `ligero`, `verificador.mjs` ya aplica la medición de tiempo y el aviso de `../Comunes/Verificador.md` sobre las pruebas de vitest (sin contar el inicio del entorno de pruebas).
- **Las reglas de diseño:** `Programas/reglas-diseno.mts`, como dice `../Comunes/Verificador.md`, viene hecho y encendido, en el script `reglas`. Exige usar las variables de `static/css/global.css`, y las compara con la marca si el proyecto la declaró, como dice «Cómo se empieza un proyecto». Mientras ese documento no tenga valores, solo exige las variables.
  - **Los colores:** Van en hexadecimal de 6 caracteres, sin `#`, y uno con otra forma hace fallar la regla. Los del tema alternativo solo se comparan si `Diseño.md` los trae, y ese tema solo puede cambiar colores: si cambia un tamaño, un espacio o cualquier otro valor de la escala, como variable o como propiedad, la regla falla. En las páginas, un `color-mix()` vale si mezcla variables de la paleta, o una de ellas con `transparent`. Para aclarar u oscurecer un color, se sugiere mezclarlo con `--color-fondo` o con `--color-texto-fuerte`, y no con blanco o negro, porque normalmente son el 'blanco' y el 'negro' de la marca y cambian con el tema. Una variable de color que no existe en `global.css` hace fallar la regla, también dentro de una mezcla.
  - **Los tamaños, los redondeados, los bordes, los espacios y los anchos:** Van en números sin unidad, y la regla los convierte con `1rem` igual a 16. El redondeado completo, `--radio-completo`, no se compara, porque vale lo mismo en todos los proyectos. De los anchos, solo se comparan las variables `--ancho-*`.
  - **Las fuentes, los pesos y los interlineados:** De las fuentes compara solo el primer nombre, porque los demás son repuestos, y los pesos y los interlineados, tal cual.
  - **Los espacios:** El ajuste fino se escribe con `calc` sobre una sola variable, y la multiplicación por -1 se usa para márgenes negativos. Lo que depende de la pantalla va en `clamp`, `min` o `max`, con la escala en sus extremos.
  - **Las sombras:** Una caja lleva `--sombra-s`, `--sombra-m` o `--sombra-l`, varias separadas por comas, o `none`. Las tres tallas van en px sin unidad: el desplazamiento horizontal, el vertical y el desenfoque. Su color, `--color-sombra`, que usan todas, va en hexadecimal con su opacidad, como 000000 14, y, como los estados, tiene un valor para cada tema. Las demás sombras, como las de un texto, se escriben con su valor.
  - **Los bordes:** Un borde o un contorno, como el del foco, lleva su grosor con `--borde-s`, `--borde-m` o `--borde-l`, o va en `0` o en `none`, y su color, con una variable de color.
  - **La opacidad de lo desactivado:** Un control desactivado la lleva con `--opacidad-desactivado`, y las demás opacidades se escriben con su valor. Va en porcentaje sin el signo: 0.5 en el código es 50 en el documento.
  - **Los factores de texto:** Si los textos de la web se ven de otro tamaño que esos números, se declaran en `Programas/reglas-diseno-proyecto.mts` `FactorTamañoTextoEscritorio`, como 1.25, y `FactorTamañoTextoMóvil`, que se aplica dentro de un `@media (max-width)`. Los dos valen 1 si no se declaran, y los redondeados, los bordes, los espacios y los anchos no llevan factor.
  - **Las columnas que lee la regla:** En cada tabla, la que se llama Valor. En la de los tamaños, la de su escala, que es la Normal, salvo que `Programas/reglas-diseno-proyecto.mts` declare otra con `ColumnaDeLaEscala`, como `"Compacto"`. Una tabla sin ninguna de esas columnas no se compara.
  - **Las escalas de otros medios:** Si un medio necesita otra escala, que no va en proporción con la de la web, la tabla de los tamaños la trae en otra columna, como `| Tamaños | Normal | Compacto |`. Si se declara una columna que ninguna tabla tiene, la regla falla y lo dice.
  - **Lo demás propio de cada proyecto:** Como una página excluida, también va en `Programas/reglas-diseno-proyecto.mts`, que se carga solo si existe.
  - **Quien no la quiera:** La quita del script `reglas`.
  - **Un proyecto que ya tiene páginas:** La enciende después de pasar a variables lo que tiene escrito a mano, con `/realizar-cambio`.
  - **Sus pruebas:** `Programas/pruebas-reglas-diseno.mts` prueba a la regla por sí sola, sin mirar la web. No está en el Verificador porque puede tardar más de 5 segundos: Se corre a mano cada vez que se edita la regla, como dice su primer comentario.
  - **El original:** Está en Web Core, y cada proyecto que la use guarda una copia idéntica. Cuando cambia, el cambio se lleva a esos proyectos.
- **La prueba de contraste:** `pruebas/interfaz/contraste.interfaz.ts`, como dice `../Comunes/Verificador.md`, mide con `@axe-core/playwright`. Sus límites se cambian en `ContrasteMínimoTextoNormal` y `ContrasteMínimoTextoGrande`. Para axe-core, grande es desde 24 píxeles, o desde unos 18,7 en negrita, que solo cuenta desde el peso 700.
  - **Qué páginas mide:** Las rutas de `src/rutas.ts` y del núcleo, así que una página nueva queda medida sola. Una ruta que no muestre una página, o que haga algo al abrirla, va en `RutasQueNoSonPáginas`, y si no está, la prueba falla y lo dice.
  - **Cuándo corre:** En el Verificador completo, y solo en Chromium.
  - **Quien no la quiera:** Borra ese archivo y la dependencia.
- **Los controles básicos:** `static/css/global.css` trae el botón, los campos, los enlaces y el foco, con el estilo de Web Core. El primer paso que toque la interfaz los rehace en el estilo de la marca, como dice «Los controles» de `Diseño.md`.
- **Las reglas generales de TypeScript del linter:** El original está en Web Core, en `Programas/reglas-typescript.mts`, y cada proyecto hecho desde Web Core guarda una copia idéntica. Cuando cambian, el cambio se lleva a los proyectos de `~/.trabajo-agentico/Proyectos.md` que están hechos desde Web Core.

## Las reglas de estilo

Si el Director tiene reglas de estilo del linter en `~/.trabajo-agentico/reglas-estilo.mts`, se copian en `Programas/reglas-estilo.mts` del proyecto (como dice `../Comunes/Verificador.md`) y entran al repositorio como parte de las reglas del proyecto. Al publicar una copia para terceros con `Copiar.mjs`, ese archivo se incluye por defecto junto con el resto del código en git, así que si no se quiere publicar, se excluye en la copia pública.

## Pruebas enfocadas

En la subsección «Verificador» del `AGENTS.md` del proyecto, las pruebas enfocadas también se pueden correr con `npx vitest related --run src/archivo.ts`, que corre las pruebas que importan ese archivo, aunque sea de forma indirecta.
