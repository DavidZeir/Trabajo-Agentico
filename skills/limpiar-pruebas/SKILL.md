---
name: limpiar-pruebas
description: Limpia las pruebas con dos listas, las que nunca se borran y las que siempre se borran, decide las demás, marca las de errores ya arreglados y ordena las que quedan por clase y por tema. El Director la invoca sobre todo el proyecto, el Líder la sigue al final de un paso y la sesión, al final de un cambio.
disable-model-invocation: true
---

> **Núcleo de Trabajo Agéntico:** Si todavía no cargaste el núcleo en esta sesión (o vienes de una compactación), lee primero `../trabajo-agentico/SKILL.md` respecto a la carpeta de este `SKILL.md`. Resuelve las rutas relativas a recursos del paquete (`../../Comunes/...`, `../../Programas/...`, `../../Plantillas/...`, `../...`, `./...`) respecto al archivo del paquete que las contiene (las rutas del proyecto como `Bases/`, `Archivos/` y `Temporal/` parten siempre de la raíz del proyecto), e invoca cada `Programas/*.mjs` por su ruta absoluta entre comillas desde la raíz del proyecto.

# Limpiar las pruebas

Si te invocó el Director, recorres todas las pruebas del proyecto. Si la sigues desde `/realizar-paso` o desde `/realizar-cambio`, recorres todas las pruebas que agregó o cambió el paso o el cambio: en un paso, según `git diff` contra la rama principal, y en un cambio, las que no están preparadas y las nuevas. En ambos casos, se revisan todos los tipos de pruebas: las de aceptación, las hechas por los Implementadores, etc.

## 1. Antes de empezar

Si te invocó el Director, revisa que la carpeta esté en la rama principal y que no tenga cambios sin confirmar, porque al final tus cambios tienen que quedar solos. Si no, detente y avísale. Si todo está bien, avísale que, mientras trabajas, no use esta carpeta.

## 2. La limpieza

Cada prueba se decide con estas dos listas. Si está en las dos, se queda.

- **Nunca se borran:**
  - Una por cada criterio de aceptación, para que ninguno quede sin prueba.
  - Una por cada regla de negocio.
  - Todas las de seguridad, que son las que revisan que nadie entre sin ser quien dice, vea o cambie lo que no es suyo, falsifique un dato, se salte un límite o saque lo que debe quedar oculto.
  - Una de punta a punta de la ruta feliz de cada funcionalidad.
- **Siempre se borran:**
  - **Las redundantes:** Las que revisan lo mismo que otra que se queda.
  - **Las que dependen de cómo está hecho el código internamente:** Las que revisan cómo lo hace, como qué funciones internas se llamaron, y no lo que hace, porque se rompen con cambios que no cambian el resultado.
  - **Las que ya no prueban nada:** Las de algo que ya no existe en el código.

**La zona gris:** Las que no están en ninguna de las dos listas las decides tú, y se quedan las que cuidan más de lo que cuestan. Una prueba cuida más mientras más probable y más grave sea el error que solo ella atrapa, y cuesta más mientras más tarde su ejecución y más se rompa con cambios que no cambian el resultado.

**Las de errores ya arreglados:** Las que solo atrapan un error que ya se arregló (y no protegen una regla de negocio ni de seguridad) no se borran: se quedan en la carpeta y en el archivo de su tema, y su nombre empieza con «Error arreglado:», para que el Verificador ligero las salte y el completo las corra. Si en cambio protegen una regla de negocio o de seguridad, se quedan como pruebas normales, sin esa marca. El código de cada arreglo lleva un comentario que describe el arreglo y el error que evita, y nombra la prueba que lo cuida, como alerta para quien lo cambie en el futuro. Si no lo tiene, agrégaselo.

Se borran también los archivos y las funciones de apoyo que queden sin uso.

Después, se ordenan las que quedan:

- **Por clase:** Cada prueba va dentro de `pruebas/`, en la carpeta de su clase: `interfaz/` si abre un navegador o una aplicación de escritorio, `pesadas/` si, con la preparación que necesita, como una base de datos simulada, tarda consistentemente más de 0,3 segundos en algún computador de desarrollo, y `ligeras/` el resto. Las de aceptación van en la carpeta `aceptacion/` de su clase, como `pruebas/interfaz/aceptacion/`.
- **Por tema:** Dentro de su clase, cada prueba va en el archivo de su tema. Un tema puede tener un archivo en `ligeras/` y otro en `pesadas/`.

Si te invocó el Director sobre todo el proyecto y, después de borrar las que sobran, marcar los errores ya arreglados y pasar las pesadas a `pesadas/`, el Verificador ligero todavía avisa que se supera su límite de tiempo, mueve a `pesadas/` las más lentas de las que quedan (como las que tocan disco, inician procesos externos o tienen una preparación costosa) hasta que deje de salir el aviso. Si ya todas son rápidas y el tiempo viene solo del volumen, repórtalo en el informe para que el Director decida. Cuando limpias solo las pruebas de un paso o de un cambio, no devuelvas a `ligeras/` una prueba que ya esté en `pesadas/`.

Solo borras y mueves pruebas, y les pones o quitas la marca de error arreglado: no escribas pruebas nuevas ni reescribas las que quedan. Al mover una prueba, se van con ella su preparación y sus importaciones, sin cambiar lo que revisa. No subas los tiempos límite ni toques el Verificador. Del código del proyecto, solo tocas los comentarios de alerta de los errores arreglados.

## 3. Al terminar

Corre el Verificador completo. Si falla por la limpieza, como una importación rota o una preparación que no se fue con su prueba, arregla eso o deshaz el cambio que lo causó, y vuelve a correrlo. Si falla por otra cosa, no la arregles, porque esa falla no es de la limpieza: si te invocó el Director, avísale, y si vienes de un paso o de un cambio, vuelve a esa habilidad, que la arregla como cualquier falla del Verificador.

Después, escribe el informe:

- Cuántas pruebas borraste por cada motivo de «Siempre se borran».
- Cuántas pruebas marcaste como errores ya arreglados.
- Las que borraste de la zona gris, cada una con su razón en una línea.
- Los comentarios de alerta que agregaste, y dónde.
- Cuántas pruebas cambiaron de clase.
- El tiempo de ejecución de las pruebas ligeras que había antes y el que queda, cuando limpias todo el proyecto.
- Las líneas de código de pruebas que había antes y las que quedan.

Si te invocó el Director, muéstrale el informe y guárdalo como `Historial/AAAA-MM-DD Limpiar Pruebas/Resumen.md`, con la fecha de hoy. Si vienes de un paso o de un cambio, al resumen solo lleva la versión breve (una o dos líneas con los totales y las líneas antes y después, detallando únicamente las borradas de la zona gris con su razón), y lo demás sigue como dice esa habilidad.
