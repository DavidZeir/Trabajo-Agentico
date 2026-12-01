# Incluir Idea

Las bases de un proyecto se construyen y se mantienen conversando con la IA. Las ideas nuevas pasan por `/incluir-idea` ([Habilidades/incluir-idea/SKILL.md](../Habilidades/incluir-idea/SKILL.md)), vengan de donde vengan: del Director, de lo que encuentra el Revisor Principal en las bases o de una diferencia entre lo que ya está hecho y las bases. Su diagrama es `Incluir Idea.html`.

Las bases quedan siempre bajo el control del Director, porque un error en ellas cuesta más que uno en el trabajo. Un trabajo mal hecho se repite hasta que cumpla con las bases, pero una idea mal incluida daña todos los trabajos que vienen después.

1. **Diseño en la cabeza del Director:** Sin IA, razonamiento propio.

2. **Bases:** Validación conversacional y construcción de los archivos `.md` de las bases con una IA de muy alta inteligencia (con acceso al resultado del trabajo si se trata de una migración) como interlocutor crítico para validar el diseño, la factibilidad, posibles huecos de lógica y faltantes no planeados.

   Es crítico de dos formas distintas:

   - **Con la lógica es firme:** Las contradicciones, las repeticiones, lo ya descartado y los huecos de lógica de fondo se resuelven antes de aprobar la idea, porque si no, dañan las bases. Una idea aprobada sí puede conservar preguntas pendientes ya identificadas (y una por decidir, la duda que se quiere retomar).
   - **Con el valor de la idea es más flexible:** Si una idea parece aportar poco valor para lo que cuesta construirla y mantenerla, lo cuestiona una sola vez con preguntas concretas y después respeta lo que el Director decida, porque qué se construye lo decide el Director.

   Las bases describen en lenguaje humano concreto y pulido lo que el proyecto ya es y lo que se planea (plan, arquitectura, diseño y solución preliminar de posibles problemas de la implementación), sin entrar en detalle técnico innecesario, salvo cuando una solución técnica o un proveedor no serían obvios para los Implementadores. Viven en la carpeta `Bases` de la raíz del proyecto, dentro de git, para que el Director apruebe cada cambio viendo su diff (la copia pública del código la deja fuera).

3. **Revisar Bases:** Con una segunda IA de otra empresa como opinión independiente (Revisor Principal), abriéndole una sesión en su propia aplicación, en la raíz del proyecto, y usando `/revisar-bases` ([Habilidades/revisar-bases/SKILL.md](../Habilidades/revisar-bases/SKILL.md)). El Director resuelve con esa misma sesión, uno a uno, los puntos que encuentre, y lo que decida incluir entra con `/incluir-idea`. No se automatiza este paso porque las bases deben quedar siempre bajo el control directo del Director.

4. **Nuevas Ideas:** `/incluir-idea` analiza la idea contra todas las bases antes de escribir. A partir de eso, el Director puede seguir conversando, aprobarla, dejarla por decidir, descartarla o clasificarla como tarea (eligiendo la prioridad si es una idea aprobada, una por decidir o una tarea puntual). La IA registra lo que corresponda siguiendo `Habilidades/Gestión de Ideas.md`, `Habilidades/Gestión de Decisiones.md` y `Habilidades/Gestión de Tareas.md`.

5. **Revisar lo hecho contra las bases:** Cuando el proyecto ya tiene algo hecho, también se compara con las bases para detectar desvíos (en el software con `/revisar-codigo-vs-bases`, [Habilidades/revisar-codigo-vs-bases/SKILL.md](../Habilidades/revisar-codigo-vs-bases/SKILL.md)). Conviene hacerlo antes de un paso importante, después de muchos cambios o al retomar un proyecto quieto.
