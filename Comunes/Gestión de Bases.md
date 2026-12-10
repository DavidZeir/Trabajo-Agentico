# Gestión de Bases

Cómo se actualizan las bases de un proyecto cuando un cambio lo justifica, y cómo comprueban las habilidades que estén bien citadas.

## Actualizar las bases

Cuando un cambio o una revisión de trabajo afecta las bases (sin venir de `Ideas Aprobadas.md`, que sigue «Realizarla» en `Gestión de Ideas.md`), evalúa si amerita tocarlas y si hay choques:

- **No toques las bases:** Si el cambio corrige una errata, arregla un error que incumplía lo que ya piden o ajusta un detalle menor que las bases no fijan, como mover algo 2 px.
- **Comprueba choques y preguntas abiertas:** Busca las palabras clave del cambio en `Bases/` (incluidos los documentos dueños relacionados, `Decisiones.md`, `Ideas Descartadas.md` y las dudas abiertas). Si el cambio contradice una regla o decisión, revive algo de `Ideas Descartadas.md` o tiene preguntas abiertas sobre el tema, no edites las bases por tu cuenta: se resuelve con el Director por `/incluir-idea`, como indique la habilidad.
- **Si justifica actualizar las bases y no choca ni tiene preguntas abiertas:** Por ejemplo, porque cambia una regla de negocio, un flujo del usuario o un dato que está o debe estar en un documento dueño, como `Diseño.md`. Actualiza lo que falte en el documento dueño y, aparte, si corresponde registrar una decisión que todavía no existe, anótala en `Decisiones.md`, como dice `./Gestión de Decisiones.md`. Si el cambio abre un tema que todavía no tiene documento dueño claro o desborda el propósito del archivo actual, no lo amontones en `Justificación.md` ni en `Diseño.md`: proponle al Director abrir un documento dueño nuevo por `/incluir-idea` y registrarlo en `Índice.md`. Después comprueba las citas como dice «Comprobar las citas», abajo.
- **Valores que compara el Verificador:** Si el proyecto tiene Verificador y el cambio agrega o modifica un valor que el Verificador compara contra el código, como una fila de `Diseño.md`, asegúrate de que el código y las bases queden actualizados juntos y de que el Verificador completo pase con ese cambio.

## Comprobar las citas

Así comprueba una habilidad de Trabajo Agéntico que las bases de un proyecto estén bien citadas: que cada enlace y cada documento nombrado existan, que cada sección citada esté en su documento, que cada índice nombre los documentos de su carpeta y que cada idea de unas `Ideas Aprobadas.md` tenga su cita en su documento dueño. También revisa las carpetas de los subproyectos. No juzga lo que dicen los documentos, porque eso lo hacen las habilidades.

Desde la raíz del proyecto (resolviendo `../Programas/Bases/Comprobar.mjs` a su ruta absoluta respecto a este archivo, sin cambiar de directorio), corre este programa:

```
node "<ruta absoluta a ../Programas/Bases/Comprobar.mjs>"
```

- **Si sale con el código 1:** Dice cada cita rota, con su documento y su línea. Si tu habilidad cambió las bases, corrige las que rompió tu cambio. Las demás, muéstraselas al Director, sin corregirlas, porque todo cambio a las bases pasa por él. La única excepción son `auditar-bases` y `auditar-trabajo-vs-bases`, que pueden corregir en su bucle mecánico citas rotas cuyo destino correcto es inequívoco, dejando siempre para el Director las que tengan cualquier ambigüedad o más de un destino posible.
- **Si sale con el código 0:** Todas las citas están bien, y dice cuántas revisó. Sigue con lo que pide tu habilidad.
- **Si avisa que quedan corchetes dobles:** No es un error, y no cambia el código con el que sale. Son partes de las bases que todavía no se llenan. Si tu habilidad las necesita, llénalas con el Director, como dice `./Llenar las Plantillas.md`.
