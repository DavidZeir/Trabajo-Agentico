# Trabajo Agéntico

El futuro del trabajo es un método que cualquier persona puede instalar, ejecutar y mejorar.

Hoy, por cada tarea hay una empresa nueva que promete hacerla con IA: una para atender a los clientes, otra para la contabilidad, otra para la publicidad, otra para las ventas, otra para el código. Cada una con su cuota, sus servidores, sus límites y su manera de hacer las cosas. Al final, un negocio paga una docena de suscripciones que no se hablan entre sí, tiene sus datos repartidos en una docena de lugares, y una docena de empresas deciden cómo trabaja algo que no es de ellas.

Y hay algo más caro que la cuota: el saber de cada negocio, lo que lo hace distinto, queda dentro del producto de otro. Si esa empresa sube el precio, cambia el producto o cierra, ese saber se va con ella. Ya pasó con el ERP y con el CRM: el negocio terminaba trabajando a la medida del programa, y salirse costaba tanto que nadie se salía.

Con la IA ya no hace falta amarrarse a nadie. Lo que vale es saber cómo se hace el trabajo, y eso se puede escribir: unas bases, unos procesos y unos programas, en archivos propios. Trabajo Agéntico es ese método. La configuración incluida viene lista para Claude Code y Codex, que ya funcionan con una suscripción de unos 20 dólares al mes, y el método se puede adaptar a otras herramientas que se sumen y a la IA que más convenga: otra suscripción, una API, un modelo gratis o uno que corre en su propio computador. Si mañana sale una herramienta mejor, se cambia la herramienta, y el método, las bases y lo aprendido siguen siendo suyos.

Dentro de ese método, la IA deja de ser un chat al que se le pregunta algo y se le copia la respuesta, y se pone a trabajar. Cada persona que dirige agentes es un Director: puede llevar un proyecto o un negocio completo con sus distintas áreas juntas, mientras él dirige y decide y los agentes proponen y ejecutan, desde la idea hasta la entrega.

## Cómo funciona

- **Unas bases:** Los documentos de cada proyecto, con lo que el proyecto ya es y lo que se va a hacer, y por qué. Son su fuente de verdad, y nada entra a ellas sin la aprobación del Director.
- **Un plan por pasos:** Cada paso tiene sus criterios para darlo por terminado.
- **Agentes que hacen el trabajo:** Planean, ejecutan y corrigen cada paso.
- **Programas propios:** Hacen sin IA lo que no necesita criterio, siempre igual y sin gastar IA: comprobar que el trabajo cumple, como que pasen las pruebas del código, hacer cálculos, ordenar datos o procesar archivos. Los agentes los corren cuando los necesitan, y la IA queda para lo que de verdad pide criterio.
- **Otro agente que revisa el trabajo:** Con dos suscripciones puede hacerlo una IA de otra empresa para mirarlo con otros ojos, y con una sola, otro agente del mismo programa.
- **La aprobación del Director antes de que algo salga:** Nada se publica, se envía ni se sube sin él.

Para instalar Trabajo Agéntico y empezar un proyecto, ve a `Configuración.md`.

## Los agentes hacen el trabajo, y el Director decide cómo evoluciona la manera de trabajar

Hay dos operaciones muy distintas:

- **Ejecutar el conocimiento:** Aplicar las instrucciones, los procesos y las decisiones que ya están establecidos.
- **Modificar el conocimiento:** Decidir qué ideas, principios o aprendizajes nuevos merecen volverse parte de esas instrucciones. De los tropiezos al terminar un trabajo, los agentes proponen mejoras, y el Director decide cuáles incorporar.

La segunda es mucho más delicada. Un trabajo mal hecho se repite hasta que cumpla con las bases. En cambio, una idea mal incluida en las bases daña todos los trabajos que vienen después. Y no todo lo que funcionó en una tarea sirve para las demás: pudo ser una excepción o una casualidad.

Por eso hay dos clases de autonomía:

| Lo que hacen los agentes | Lo que decide el Director |
| --- | --- |
| Hacer el trabajo | Cambiar cómo se hace |
| Aplicar las bases | Incluir ideas nuevas en las bases |
| Seguir los procesos | Cambiar los procesos |

El Director no tiene que intervenir en cada acción para seguir siendo el centro del sistema. Él decide en qué momentos se detienen los agentes a esperarlo, como al aprobar el plan, después de cada parte del trabajo o solo al final, según la confianza que les tenga y lo que pida cada trabajo, y lo cambia cuando quiera en un archivo de preferencias. Así podría dedicarle más tiempo a lo que solo él aporta: la dirección, las ideas, la creatividad y la intuición de lo que pide su mercado.

## Un mismo esqueleto para cualquier trabajo

Los agentes no tienen que saber inventar cómo se hace cualquier trabajo. Necesitan buenas instrucciones sobre cómo se hace ese trabajo. El esqueleto se mantiene, y lo que cambia en cada área son los procesos, las herramientas, los criterios de calidad y hasta los ciclos de trabajo. Por ejemplo, entre el software y el diseño gráfico:

| | Software | Diseño gráfico |
| --- | --- | --- |
| Planear | Requisitos y arquitectura | Encargo y exploración |
| Ejecutar | Código y pruebas | Bocetos y propuestas |
| Comprobar | Pruebas y linter | Consistencia, legibilidad y fidelidad al encargo |
| Revisar | Revisión del código | Crítica de diseño |
| Entregar | Código y documentación | Archivos y especificaciones |

Lo común va en unas instrucciones generales, que comparten todas las áreas, y lo propio de cada una va en sus habilidades, las instrucciones que sigue la IA en cada proceso. Así, mejorar una habilidad común, como la que incluye las ideas en las bases, sirve para todas las áreas a la vez. Y cambiar cómo se realiza un paso de software no toca el diseño gráfico, que tendría sus propias instrucciones, parecidas pero aparte. Compartir las reglas no obliga a trabajar igual: dos áreas pueden guardar su conocimiento de la misma forma y hacer su trabajo de maneras distintas.

## Lo que ya funciona en común

Trabajo Agéntico generaliza lo que ya funciona en común, no lo que imagina que debería funcionar en común. Muchos sistemas terminan complicados por anticipar veinte escenarios que todavía no existen.

Por eso nació en el software, donde ya está probado en proyectos reales, y cada área nueva entra cuando se pruebe en un proyecto de verdad, con lo que resulte reutilizable. No hace falta resolver hoy cómo se hace el trabajo jurídico, el contable o el de arquitectura.

## Cómo está armado por dentro

Trabajo Agéntico se organiza en tres piezas:

- **Documentos:** Archivos `.md` con las reglas, las explicaciones de los procesos y las bases de cada proyecto, que son su fuente de verdad. Cada idea entra a las bases con la aprobación del Director (`Procesos/Incluir Idea.md`), `Pasos Pendientes.md` indica qué sigue y `Pasos Terminados.md` conserva los pasos finalizados con sus criterios de aceptación.
- **Habilidades:** Programas escritos en español que ejecuta la IA, como `/incluir-idea`. Están en `Habilidades/`.
- **Programas:** Código que hace sin IA lo que no necesita criterio, como el Verificador, que comprueba el trabajo de cada proyecto. Los que sirven a todos los proyectos van en `Programas/`. En cualquier área sirven igual los scripts propios, las bibliotecas o los servidores MCP que hagan lo que haría un programa pequeño, y un proceso puede empezar como un programa, por ejemplo en TypeScript o JavaScript, que le da el esqueleto y llama a la IA solo en las partes que necesitan criterio.

Lo que se hace una sola vez, en cada computador o al empezar un proyecto, está en `Configuración.md`.

### El software

En el software, después de las bases, la ejecución tiene tres procesos, de mayor a menor, cada uno con su explicación en `Procesos/`:

- `Realizar Paso.md`: Un paso pendiente, que los agentes implementan con pruebas y revisiones, hasta la aprobación del Director.
- `Realizar Cambio.md`: Un cambio, que es un paso en pequeño, para lo que queda fuera de los pasos previstos.
- `Realizar Ajuste.md`: Un ajuste, para lo que es pequeño y se comprueba con solo mirarlo.

El Verificador de cada proyecto comprueba el código, y lo de cada tecnología está en `Conectores/`.

### Otras áreas

Trabajo Agéntico lleva la dirección de cada área, que es decidir y cambiar cómo se trabaja, como las reglas, los precios, las plantillas y los procesos. La operación del día a día, como cada cotización o cada respuesta a un cliente, la hace su propio programa, como el ERP, con su propio responsable. Trabajo Agéntico sí puede construir o cambiar ese programa, como cualquier proyecto. Es lo mismo que en el software, donde construye y cambia la aplicación, y la aplicación atiende a sus usuarios.

Fuera del software todavía no está probado, pero su forma sirve igual para cualquier trabajo que se pueda delegar en agentes. En cada área, la pieza difícil es la de las comprobaciones automáticas: hay que encontrar qué puede comprobar un programa, como que las cuentas cuadren. Algunas áreas donde se podría aplicar:

- **Marketing:** El plan y la voz de la marca como fuente de verdad, los textos revisados por otra IA, comprobaciones de ortografía, enlaces y largo, y la aprobación del Director antes de publicar.
- **Servicio al cliente:** La base de conocimiento como fuente de verdad, con reglas como lo que no se puede prometer, y cada cambio aprobado por el Director antes de pasar al programa que atiende a los clientes.
- **Ventas:** La política comercial, los precios y las plantillas de las propuestas como fuente de verdad, y cada cambio aprobado por el Director antes de pasar a los programas de la operación, como el ERP o el chatbot de servicio al cliente.
- **Contenido y manuales:** Guías y artículos que salen de las bases y se revisan contra ellas.
- **Finanzas:** El presupuesto y la definición de las métricas como fuente de verdad, y cuadres automáticos en los informes con los que decide el Director, como un Verificador de los números.
- **Legal y cumplimiento:** El manual de reglas y las políticas como fuente de verdad, y las plantillas de los contratos revisadas contra él, con la aprobación del Director al final.
- **Gerencia:** Informes y seguimiento de los pendientes, con las decisiones anotadas como en `Decisiones.md`.

## Dónde va cada cosa

Cada proceso tiene su explicación en `Procesos/`: la vista de conjunto, qué hace el Director y las razones, criterios y riesgos de las decisiones. Los papeles y los términos están en el Glosario de `Locales/AGENTS.md`, para que todas las IAs los tengan siempre a la vista. Las explicaciones no dicen cómo se escribe el código ni nada propio de un proyecto. Son para el Director: ninguna IA las carga sola.

Cada explicación lleva el nombre de su habilidad principal y tiene al lado su diagrama, con el mismo nombre, como `/realizar-paso`, `Realizar Paso.md` y `Realizar Paso.html`. Cada archivo cumple una función.

- **La habilidad:** Es el documento dueño de las instrucciones que sigue la IA para ejecutar el proceso (pasos, comandos, carpetas, parámetros, ciclos, techos, paradas y casos en que se detiene). Como está escrita en español claro, también es donde el Director consulta el detalle operativo cuando lo necesita.
- **La explicación:** Es el documento dueño de la vista de conjunto y de las razones, criterios y riesgos del proceso. No repite el procedimiento de la habilidad ni de los archivos con instrucciones comunes de `Habilidades/`: cuenta en pocas palabras cómo encajan las piezas y por qué el proceso se hace así, y enlaza la habilidad para el detalle operativo.
- **El diagrama:** Representa el proceso completo para el Director, dibujado a partir de la habilidad (secuencia, actores, ciclos, techos y paradas) y la explicación (contexto y lo que hace el Director fuera de la habilidad). Si hay diferencias en lo operativo, vale la habilidad. En el resto, vale la explicación. Las IAs no lo leen, salvo para volver a dibujarlo.

Cuando cambia algo de un proceso, se cambia en este orden: primero la habilidad o el archivo con instrucciones comunes de `Habilidades/` que lo tiene (si cambia lo operativo), después su explicación (si cambian la vista de conjunto, las razones, los criterios o los riesgos) y al final su diagrama (si cambia lo que dibuja), aunque la idea haya salido de leer la explicación. Si solo cambia una razón, un criterio o una recomendación para el Director, se actualiza directo en la explicación.

Lo que una explicación le pide hacer a una IA está en la habilidad de ese momento, para que ninguna habilidad tenga que leer las explicaciones. Si más de una habilidad necesita lo mismo, va una sola vez en un archivo con instrucciones comunes de `Habilidades/`, como `Llamar a Revisores.md`, y cada habilidad lo nombra en el paso donde lo necesita. Las repeticiones cortas, como las secciones del final del plan, se quedan en cada habilidad, para que la IA no tenga que saltar entre archivos por unas pocas líneas. Lo que es solo para el Director, como sus decisiones, las razones o los costos, no va en ninguna habilidad ni en esos archivos. Los términos del Glosario no se copian, porque todas las IAs ya lo tienen.

Cada lugar lo tiene a la vista alguien distinto: `Locales/AGENTS.md` lo cargan todas las sesiones; `Habilidades/Revisores.md` y el archivo de revisión del área (como `Habilidades/Revisar Software.md`), cada revisor en su revisión; una habilidad, solo la IA que la usa y en ese momento; un archivo con instrucciones comunes de `Habilidades/` que comparten las habilidades, solo la IA que llega a él desde una de ellas, en el paso donde lo necesita; las explicaciones, sus diagramas, `Configuración.md` e `Introducción.md`, nadie por su cuenta. Por eso, para decidir dónde va algo nuevo:

- Si es un papel o un término de Trabajo Agéntico, va en el Glosario, en `Plantillas/Agents Global.md`.
- Si es por qué una pieza de Trabajo Agéntico se llama así, como un término o una habilidad, y qué nombres se descartaron, va en `Nombres.md`.
- Si es una razón de diseño, un criterio o un riesgo de un proceso, o cómo encajan sus habilidades con el trabajo del Director, va en su explicación, en `Procesos/`.
- Si una habilidad empieza a seguir o a proponer otra, o si cambia lo que se repite y su techo, se actualiza `Procesos/Mapa de las Habilidades.html`.
- Si se hace una sola vez, en cada computador o al empezar un proyecto, va en `Configuración.md`.
- Si es para presentarle Trabajo Agéntico a quien lo está conociendo o es una regla para armar el flujo, como dónde va cada cosa o cuándo usar agentes auxiliares, va en `Introducción.md`.
- El texto de la licencia está en `LICENSE`, y el permiso para usar las plantillas y lo que hacen las IAs sin las condiciones de la AGPL, en `Permiso Adicional.md`.
- Si es una práctica del Director al trabajar con el agente, que ninguna habilidad pide ni comprueba, va en `Prácticas del Director.md`.
- Si explica una carpeta, lo que tiene y cómo se usa, va en su `Índice.md`. Una carpeta que no necesita explicación no lleva Índice.
- Las ideas para cambiar Trabajo Agéntico, y lo que se consulta para tomarlas, van en cuatro archivos de la raíz. Son de cada Director, que puede cambiar el método a su gusto: si existen, se usan, y si no, no pasa nada, porque se crean cuando hagan falta. Por eso no vienen en la copia pública, que trae solo el método. Las tres listas de ideas no siguen `Habilidades/Gestión de Ideas.md`, que es para las bases de los proyectos: Trabajo Agéntico no se cambia con su propio método, porque auditar el método con el mismo método se vuelve un enredo. Los cuatro archivos son:
  - `Ideas por Decidir.md`: Las propuestas que el Director quiere retomar antes de decidir, con la prioridad para retomarlas y su duda, si la hay.
  - `Ideas Aprobadas.md`: Las ideas que el Director aprobó, con por qué pueden esperar y dónde irían cuando entren. Cuando una se realiza, sale de allí y queda escrita en su lugar.
  - `Ideas Descartadas.md`: El motivo de cada idea que el Director discutió a fondo y descartó, para que se pueda consultar si vuelve a plantearse.
  - `Referencias.md`: Los marcos, los métodos y los artículos de otros que sirven para compararlos con el flujo o para tomarles ideas.
- Si es un paquete o un catálogo de habilidades de otros, para copiarlas y usarlas, va en `Habilidades/Índice.md`.
- Si es una regla que la IA sigue siempre, haga lo que haga, va en `Plantillas/Agents Global.md` si es para todos los que usan Trabajo Agéntico, o en `Locales/Agents Personal.md` si es un gusto del Director.
- Si es algo que cada Director decide a su manera, como los modelos de cada papel o las paradas del flujo, va en `Locales/Preferencias.json` (como detalla `Locales/Índice.md`), y sus valores predeterminados van en las dos plantillas, `Plantillas/Preferencias.json` y `Plantillas/Preferencias Dos Suscripciones.json`, que tienen las mismas claves.
- Si no va en git, como lo propio del Director o lo que se arma en cada computador, va en `Locales/`.
- Si es una regla común para cualquier revisor (roles generales o cómo reportar hallazgos), va en `Habilidades/Revisores.md`. Si es qué deben buscar los revisores de un área, va en el archivo de revisión de esa área, como `Habilidades/Revisar Software.md`.
- Si es algo con lo que nace cada proyecto, va en su plantilla, en `Plantillas/`. Una plantilla, como las de las bases, dice qué es su documento y qué forma tiene, y casi nada del método: las reglas para manejarlo, como cuándo entra algo, quién lo decide o cómo se cierra, van una sola vez en un archivo con instrucciones comunes de `Habilidades/`, como `Gestión de Ideas.md` o `Gestión de Pasos.md`, y la plantilla lo nombra en una línea. La plantilla se copia a cada proyecto, así que una regla escrita en ella hay que llevarla a todos cada vez que cambia, mientras que en `Habilidades/` cambia una sola vez para todos.
- Si es de una tecnología, como lo que se instala para trabajarla o lo que ya trae un proyecto hecho con ella, va en su archivo de `Conectores/`, que solo se lee en los proyectos que la usan.
- Si es lo que hace la IA en un momento del flujo, va en la habilidad de ese momento (o en un archivo con instrucciones comunes de `Habilidades/`, según la regla de arriba). En la explicación del proceso solo se menciona si hace falta para entender la vista de conjunto o su porqué.
- Si es propio de un área en un paso, un cambio o un ajuste, va en el archivo de esa área, dentro de la carpeta de su habilidad, como `Habilidades/realizar-paso/Software.md`.
- Si es de un proyecto, lo técnico que la IA necesita en cada sesión va en su `AGENTS.md`, y el diseño, lo que ya es y lo que se va a construir, y por qué, en su carpeta `Bases`.
- Lo que deja cada paso o cambio queda en la carpeta `Pasos/` del proyecto: es su historial, y no la fuente de verdad.
- Si es un trabajo que un programa puede hacer sin IA, igual en todos los proyectos, el programa va en `Programas/`.
- Si un programa lo puede comprobar, además va al linter o al Verificador.

## Cuándo usar agentes auxiliares

Al construir este flujo, o cualquier otro con IA, cada trabajo lo hace un solo agente, salvo que haya una razón para repartirlo. Un agente aparte suele gastar más tókenes y pierde contexto en cada traspaso: solo sabe lo que se le dice, y lo que descubre llega resumido al agente principal.

- **Sí:**
  - **Una visión independiente:** Revisar el trabajo de otro sin su contexto ni sus argumentos, como los revisores.
  - **Partes de verdad independientes, cuando la velocidad importa:** No tocan lo mismo ni dependen de lo que decida la otra, y cada una toma tanto tiempo que hacerlas a la vez ahorra mucho. Por ejemplo, investigar varias fuentes distintas al mismo tiempo.
  - **Mucho material del que solo importa la conclusión:** Recorrerlo en otro agente, que solo devuelve la conclusión. Así el agente principal no relee ese material cada vez que responde.
  - **Una parte que debe hacerse con menos herramientas:** Leer lo que viene de fuera, como correos o sitios web, sin poder escribir ni enviar nada, y pasarle al agente principal solo los datos estructurados de lo que necesita, sin texto libre.
- **No:**
  - **Para partes que dependen entre sí:** Cada agente decidiría sin ver lo que decidieron los otros, y después chocan.
  - **Para tareas pequeñas:** El traspaso cuesta más que hacerlas directo.
- **Tal vez:**
  - **Para enfocar:** Un contexto limpio ayuda en una tarea larga y aislada, pero solo si no depende de lo que ya se habló.

## Licencia

Copyright © 2026 David Zeir. Trabajo Agéntico se publica con la licencia GNU Affero General Public License, versión 3, cuyo texto está en `LICENSE`. Lo que copias de sus plantillas a tus proyectos, y lo que hacen las IAs con sus habilidades, no queda sujeto a la AGPL, como dice `Permiso Adicional.md`.
