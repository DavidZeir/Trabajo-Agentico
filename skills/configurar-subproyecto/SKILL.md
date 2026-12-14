---
name: configurar-subproyecto
description: "Configura un subproyecto dentro de un proyecto de Trabajo Agéntico: arma su propia carpeta en las bases (con su índice, su justificación y sus decisiones) y en la raíz si hace falta, ordena lo que ya existía del tema en las bases o pone al día un subproyecto ya configurado. Úsala cuando el Director quiera darle su propia carpeta a un tema o a una línea de trabajo, o revisar la configuración de un subproyecto existente. Solo la invoca el Director."
argument-hint: "[el subproyecto y su ruta, opcional]"
disable-model-invocation: true
---

> **Núcleo de Trabajo Agéntico:** Si todavía no cargaste el núcleo en esta sesión (o vienes de una compactación), lee primero `../trabajo-agentico/SKILL.md` respecto a la carpeta de este `SKILL.md`. Resuelve las rutas relativas a recursos del paquete (`../../Comunes/...`, `../../Programas/...`, `../../Plantillas/...`, `../...`, `./...`) respecto al archivo del paquete que las contiene (las rutas del proyecto como `Bases/`, `Archivos/` y `Temporal/` parten siempre de la raíz del proyecto), e invoca cada `Programas/*.mjs` por su ruta absoluta entre comillas desde la raíz del proyecto.

# Configurar un subproyecto

Pedido: $ARGUMENTS

Si no viene nada, pregunta qué parte del proyecto va en su propia carpeta o qué subproyecto se va a revisar.

Configuras un subproyecto dentro de `Bases` (y en la raíz, si hace falta) con la estructura del flujo de Trabajo Agéntico. Antes de hacer cambios, identifica en cuál de los tres casos está el subproyecto y confírmaselo al Director si hay alguna duda.

## 1. Detectar el caso y leer las bases

1. Lee el `Índice.md` de las bases y busca en todos sus documentos lo que ya hay del tema, para saber si el subproyecto ya existe o qué material habría que ordenar en su carpeta. Busca también las letras que ya tienen los subproyectos, tanto en sus `Índice.md` como en las decisiones de creación de `Decisiones.md`, para darle la que sigue cuando sea nuevo sin repetir ninguna.
2. Clasifica el pedido en uno de los tres casos:
   - **Caso 1 (Subproyecto nuevo desde cero):** Todavía no tiene carpeta ni documentos repartidos en las bases.
   - **Caso 2 (Tema existente en las bases que pasa a subproyecto):** Hay documentos o notas sueltas del tema en otros documentos de `Bases` (o una subcarpeta que todavía no tiene la estructura de un subproyecto) que hay que ordenar en su carpeta propia.
   - **Caso 3 (Subproyecto ya configurado o con configuración parcial, para poner al día):** Ya existe como subproyecto (tiene su carpeta en `Bases`, su letra o su registro en el índice o en `Decisiones.md` de arriba), aunque le falte algún documento base, aviso, enlace o configuración propia. Completa únicamente lo que falte, conservando su letra, sus decisiones y el contenido existente sin volver a registrar la creación.

## 2. Estructura y letra

Puede haber tantos niveles de carpetas dentro de `Bases` como el Director quiera, y los intermedios no tienen reglas propias: cada carpeta tiene los documentos que necesite, aunque se llamen igual que uno de arriba. Si algo choca con las bases de arriba, es una inconsistencia de las bases y se resuelve con el Director.

Cada subproyecto tiene una letra, en el orden en que se crean: A para el primero, B para el segundo y así. Con ella se numeran sus decisiones, como dice `../../Comunes/Gestión de Decisiones.md`, y sus pasos, si los tiene, como A1, para no chocar con los pasos del proyecto ni con los de otro subproyecto.

## 3. Ejecutar según el caso

### Casos 1 y 2: Crear la carpeta, ordenar lo que ya había y conectar

1. **Preguntar lo que falte (una cosa a la vez):**
   - **La tecnología, si es de código:** Si el Director aún no la eligió, muéstrale las opciones que correspondan de `../../Conectores/Índice.md`. Si la tecnología tiene conector, léelo antes de definir la ruta.
   - **La ruta:** Dentro de `Bases`, como `MarcaY/ProductoZ`. Conserva la ruta del subproyecto si ya existe. Para uno nuevo, usa la que indicó el Director o la que propone el conector. Pregunta solo si falta.
   - **La justificación:** Las partes de su `Justificación.md`, en el punto siguiente.
   - **Una carpeta en la raíz:** Si el subproyecto la necesita para su trabajo, como unos diseños en HTML o su código. Si no es de código, no se anota en la sección «Subproyectos» del `AGENTS.md` del proyecto ni se mueve nada de ella.
2. **Crear la carpeta `Bases/[ruta]/` con tres documentos:**
   - **`Índice.md`:** Su índice. Dice qué es el subproyecto y cuál es su letra, con la que se numeran sus decisiones y sus pasos, enlaza el Glosario y tiene su tabla «Por tema», como la del `Índice.md` del proyecto.
   - **`Justificación.md`:** Con estas secciones:
     - **«El propósito»:** Por qué se crea el subproyecto.
     - **«Por qué tiene su carpeta»:** Qué hace que sus documentos vayan en su propia carpeta, y no mezclados con los del resto del proyecto.
     - **«Cómo se conecta»:** Qué toma del resto del proyecto y qué le aporta.
     - **«El alcance»:** Qué incluye y qué deja por fuera.
     - **«Los involucrados»:** Quiénes participan y quién es su responsable.
     - **«Cuándo termina»:** Si tiene un final, como la renovación de una bodega, qué tiene que pasar para darlo por terminado. Si sigue mientras exista el proyecto, como una línea de productos, se omite.
   - **`Decisiones.md`:** Dice que sus decisiones se numeran con D y su letra.

   Los demás documentos, como `Tareas Pendientes.md` con `Tareas Terminadas.md`, las listas de ideas o `Pasos Pendientes.md` con `Pasos Terminados.md`, se crean en la carpeta del subproyecto la primera vez que hacen falta, desde las plantillas de `../../Plantillas/Bases/`. `Diseño.md` y el Glosario casi nunca hacen falta, porque lo común es que todo el proyecto comparta su marca y sus definiciones.

   Cada documento de la carpeta que se llame igual que uno de arriba, como `Índice.md`, `Decisiones.md` o `Tareas Pendientes.md`, empieza, justo después de su título, con este aviso, que enlaza al de su mismo nombre más cercano hacia arriba. Así, una sesión que abre solo el de la carpeta sabe que le falta leer el otro:

   ```
   > **Se lee junto con** [el documento de arriba](ruta al de arriba) de las bases del proyecto: aquí solo va lo propio de [el subproyecto].
   ```

   Esto vale también para los que se crean después, la primera vez que hacen falta.

   Si el subproyecto necesita una carpeta en la raíz, créala con la misma ruta de su carpeta en las bases, como `MarcaY/ProductoZ/`.

   Si es de código, sigue primero las instrucciones de inicio de su conector, si lo tiene. Después, sigue la sección «Subproyectos» del `AGENTS.md` del proyecto. Si el conector ya dejó un `AGENTS.md` en el subproyecto, conserva sus instrucciones al completarlo. En el primer paso con código, completa lo que falte del Verificador, como dice `../../Comunes/Verificador.md`.
3. **Ordenar lo que ya había (solo en el Caso 2):** Si las bases ya tenían cosas del subproyecto, sueltas en otros documentos o en una subcarpeta que no tiene la forma de un subproyecto, repártelas en los documentos de su carpeta sin perder nada, y quítalas de donde estaban:
   - **Lo que hoy vale:** A un documento dueño del subproyecto, escrito en presente.
   - **Las decisiones:** Las que ya tienen número en unas `Decisiones.md` se quedan ahí, con su número, porque son historia y otros documentos las pueden citar. Solo se actualiza a dónde apuntan, si su documento dueño pasa a la carpeta del subproyecto. Si arriba hay otro documento con el mismo nombre, como `Justificación.md`, la flecha lleva un enlace relativo con la sección, como `→ [Justificación](MarcaY/ProductoZ/Justificaci%C3%B3n.md#el-propósito)`, porque el nombre solo llevaría al de arriba. Las que estaban sueltas en otros documentos, sin número, pasan a sus `Decisiones.md`, con los números de su letra, cada una apuntando a la sección de su documento dueño.
   - **Las opciones abiertas:** A sus `Ideas Propuestas.md`.
   - **Los pendientes:** A sus `Tareas Pendientes.md`.
4. **Conectar con las bases de arriba:**
   - **El índice:** Agrega el subproyecto a la tabla «Por tema» del índice de arriba, con un enlace a su `Índice.md`. El índice de arriba es el `Índice.md` de la carpeta que contiene al subproyecto. Si esa carpeta no tiene uno, como `Bases/MarcaY/` cuando solo agrupa subproyectos, es el de la siguiente carpeta hacia arriba que sí lo tenga, como el de `Bases/`.
   - **La decisión:** Las `Decisiones.md` de arriba registran que se creó el subproyecto, con su ruta y su letra.

### Caso 3: Subproyecto ya configurado o parcial (poner al día)

1. Revisa la carpeta del subproyecto en `Bases/[ruta]/` y, si tiene código, su carpeta en la raíz:
   - Que existan `Índice.md` (con su letra y tabla «Por tema»), `Justificación.md` y `Decisiones.md`, conservando la letra ya asignada y lo que ya esté escrito.
   - Que cada documento que comparta nombre con uno de arriba lleve el aviso «Se lee junto con» enlazando al más cercano hacia arriba.
   - Que esté enlazado en el `Índice.md` de arriba y registrado en las `Decisiones.md` de arriba (sin duplicar la decisión si ya existe).
   - Si es un subproyecto de código, que esté listado en «Subproyectos» del `AGENTS.md` de la raíz y que su carpeta tenga su propio `AGENTS.md` con la línea inicial de subproyecto.
2. Muéstrale al Director una lista corta de lo que falta o conviene actualizar.
3. Aplica únicamente los cambios que el Director apruebe. Nunca sobrescribas contenido ya escrito en las bases sin su aprobación explícita.

## 4. Cerrar

1. Comprueba las citas de las bases, como dice «Comprobar las citas», en `../../Comunes/Gestión de Bases.md`.
2. Resume en pocas líneas qué caso se detectó, qué se creó, ordenó o actualizó y en qué archivos.
