# Implementar software

Reglas comunes de programación que siguen los Implementadores de `/realizar-paso` (en su copia de trabajo) y la sesión de `/realizar-cambio` (en la carpeta principal).

## Diseño de la interfaz

Si tu trabajo toca la interfaz, lee antes `Diseño.md` (si las bases lo tienen) y síguelo. Si hace falta un color o un tamaño que no está en `Diseño.md`, no lo inventes ni cambies las bases por tu cuenta: avísale al Líder (en un paso) o pregúntale al Director (en un cambio).

## Linter y pruebas mientras programas

- Mientras trabajas, corre el arreglo automático del linter, que deja casi todo el estilo como piden las reglas. El Verificador corre el mismo linter, pero solo comprueba: nunca modifica el código.
- Para ir probando, corre las pruebas enfocadas de lo que tocas, como dice el `AGENTS.md`, y las de interfaz solo en Chromium: los tres navegadores quedan para el Verificador completo.

## Ver la aplicación, capturas y registros

- Cuando necesites ver la aplicación, iníciala con `npm run iniciar`, que no choca con lo que tenga abierto el Director ni con otras copias de trabajo, y nunca usa los datos de producción.
- Si tu trabajo tiene interfaz, mírala tomando y revisando capturas, y corrige lo que veas antes de pasar al Verificador: en la web, con scripts de Playwright, y en escritorio o móvil, de la pantalla o del emulador.
- Las capturas y los registros van en la carpeta `Temporal/` de donde trabajas (cómo se guardan los registros lo define cada proyecto). Cuando algo falle, lee los registros, en vez de adivinar.
- Cierra solo lo que iniciaste tú, por su proceso, y nunca por su nombre, porque el Director, las demás copias de trabajo o la carpeta principal pueden tener corriendo programas que se llaman igual.
