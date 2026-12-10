# Gestión de Decisiones

Cómo se escriben, se numeran, se corrigen y se cambian las decisiones de las bases de un proyecto. Lo siguen `Gestión de Ideas.md` y `configurar-subproyecto` al registrar una decisión, y cualquier sesión que cambie `Decisiones.md`. La forma de cada decisión y la de sus marcas están en `Decisiones.md`.

## Escribir una decisión

Registra en `Decisiones.md` solo lo que cambia las bases de un proyecto, ya sea en un documento dueño o en `Ideas Descartadas.md`. Las erratas y los retoques de redacción se corrigen sin registrar una decisión.

Escribe cada entrada en una sola línea: un titular corto (una frase en presente que exprese lo decidido como regla), seguido de una única frase corta con el porqué si no es obvio, y la flecha `→` al documento y la sección que correspondan. Nunca agregues más de una frase para el porqué ni incluyas el relato de cómo se llegó a decidir.

Deja los detalles de la especificación y el argumento completo del descarte en los documentos que indica `Gestión de Ideas.md`. Si falta algún detalle, complétalo en el documento que corresponda. Así el Director puede leer cada decisión de un vistazo y se mantiene breve el registro que `incluir-idea` lee entero.

- **Idea aprobada o regla vigente:** Enlaza al documento dueño y su sección, incluso mientras la especificación esté en `Ideas Aprobadas.md`. Así el enlace sigue sirviendo cuando la idea se traslada. La especificación se guarda y se traslada como dice `Gestión de Ideas.md`.
- **Idea descartada:** Enlaza a `Ideas Descartadas.md` y su sección, con el titular de qué se descartó y una única frase corta con la razón, sin duplicar la explicación completa.

## Numerar una decisión

Cada decisión lleva el número siguiente de su carpeta, sin repetir ninguno y sin ceros a la izquierda: D-1, D-2 y así en las bases del proyecto, y D con la letra del subproyecto en la carpeta de un subproyecto, como DA-1, para que no se confundan. La letra la dice el `Índice.md` del subproyecto.

## Corregir una decisión sin subir

Mientras una decisión no se haya subido, puedes corregirla en la misma entrada, aunque el Director ya la haya preparado o confirmado. Si hay varias entradas sin subir sobre lo mismo, júntalas y actualiza sus referencias. Si hace falta renumerar, cambia solo los números de las decisiones sin subir.

## Cambiar una decisión que ya se subió

Una decisión que ya se subió forma parte del historial, porque otros la pueden haber leído o citado por su número. Si cambia, conserva la entrada original y agrega otra con el número siguiente. Indica en la nueva si «Reemplaza D-n», «Modifica D-n» o «Amplía D-n». Actualiza el documento dueño y marca la entrada original según corresponda:

- *[Reemplazada por D-n]*: Ya no vale. Se puede saltar.
- *[Modificada por D-n]*: Vale, salvo lo que cambió esa otra.
- *[Ampliada por D-n]*: Vale completa. Esa otra le agrega detalle.
