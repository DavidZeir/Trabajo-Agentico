# Habilidades

Las habilidades propias existen una sola vez, aquí, con una carpeta por habilidad. Aquí se editan y aquí quedan en git.

Claude y Codex buscan sus habilidades cada uno en su propia carpeta:

- `%USERPROFILE%\.claude\skills\`
- `%USERPROFILE%\.codex\skills\`

La documentación de Codex ya solo nombra `%USERPROFILE%\.agents\skills\` para las habilidades de cada usuario, pero Codex todavía lee la suya.

Ahí, cada habilidad de esta carpeta tiene una carpeta con el mismo nombre que no es una copia: es un enlace de carpeta (en Windows se llama junction) que apunta a la de aquí. Al abrir el enlace, Windows muestra lo que hay aquí. Por eso se ve el mismo `SKILL.md` en los tres lugares: es un solo archivo, y si se cambia desde cualquiera, cambia en los tres. Esos enlaces los crea `Programas/Agents Global/Instalar.mjs`, al configurar Trabajo Agéntico en cada computador. La habilidad `usar-computador` solo aplica a Codex y solo se enlaza en su carpeta.

Las habilidades de terceros no viven aquí: cada programa las instala en su propia carpeta.

## Las habilidades

Cada habilidad vive en su propia carpeta, con su `SKILL.md` (y un archivo por área, como `Software.md`, cuando trabaja por área). Cómo se conectan las del flujo está dibujado en `Procesos/Mapa de las Habilidades.html`:

- `incluir-idea/`: Incluye una idea nueva en las bases del proyecto, o quita algo del plan, revisando repeticiones, choques y huecos de lógica.
- `crear-paso/`: Convierte ideas aprobadas y tareas pendientes en pasos de `Pasos Pendientes.md`, con sus criterios de aceptación.
- `realizar-paso/`: Realiza un paso pendiente por etapas, con pruebas de aceptación protegidas y revisores, hasta dejarlo listo para el Director.
- `realizar-cambio/`: Realiza un cambio pequeño o corrige un error fuera de los pasos previstos, en una sola sesión, con plan corto y un revisor.
- `realizar-ajuste/`: Hace un ajuste pequeño que se comprueba con solo mirarlo, sin plan ni revisor (se invoca directo o de manera implícita desde `AGENTS.md`).
- `limpiar-pruebas/`: Ordena y limpia las pruebas del proyecto, y marca las de errores ya arreglados.
- `configurar-proyecto/`: Configura un proyecto con Trabajo Agéntico: empieza uno nuevo desde las plantillas, suma el flujo a uno existente, alista uno recién clonado o pone al día las plantillas de uno ya conectado.
- `configurar-subproyecto/`: Crea o pone al día la carpeta propia de un subproyecto en las bases (y en la raíz, si hace falta) y lo enlaza al índice de arriba.
- `auditar-bases/`: Audita en frío todas las bases del proyecto para detectar contradicciones, vacíos o decisiones técnicas débiles antes de construir, corrigiendo en bucle solo los fallos mecánicos inequívocos.
- `auditar-trabajo-vs-bases/`: Audita el resultado completo del proyecto (código, diseño, documentos u otro trabajo) contra las especificaciones vigentes de las bases, corrige solo los fallos mecánicos inequívocos y reporta diferencias y lo que sobra.
- `revisar-y-corregir/`: Revisa trabajo hecho fuera de un paso o de un cambio (código, bases, documentos, habilidades u otros archivos) con el Revisor Principal y corrige lo bloqueante vuelta tras vuelta (con parámetro opcional `corregir: no` para solo revisar).
- `explorar-marca/`: Explora opciones de marca en rondas con varios agentes, con una ronda de bocetos rápidos antes de hacerlas completas, hasta que el Director elige una y entra a las bases.
- `explorar-diseno-web/`: Explora en rondas cómo se ve la web del proyecto, empezando por la página principal, desde afinar su marca hasta reinventarla.
- `explorar-logo/`: Explora en rondas el logo del proyecto en SVG a partir de su marca en `Diseño.md`, con una ronda de bocetos antes de dibujar, hoja de prueba e inspección visual propia.
- `use-css/`: Reglas de la arquitectura USE para escribir o editar HTML y CSS.
- `usar-computador/`: Instrucciones para el control del computador de Codex (solo se enlaza en Codex).

## Los archivos con instrucciones comunes

Los demás archivos de esta carpeta, fuera de este `Índice.md`, son instrucciones comunes que usan las habilidades: cada una los nombra en el paso donde los necesita. No son habilidades, así que no se enlazan.

- `Revisores.md`: El protocolo común que reciben los revisores en cualquier área: los roles generales y cómo reportar y clasificar cada hallazgo.
- `Revisar Software.md`: Los criterios de revisión propios del software (qué buscar y el rol de `Revisor de Pruebas`). Complementa `Revisores.md` y se envía junto con él en cada revisión de software.
- `Llamar a Revisores.md`: Cómo se llama a los revisores por la terminal, con el comando de cada programa, lo que va en el pedido y qué hacer si se quedan sin cupo. Su programa, su modelo y su razonamiento salen de las preferencias del Director.
- `Verificador.md`: Cómo se crea el Verificador de un proyecto. Lo sigue el primer paso con código.
- `Copias de Trabajo.md`: Cómo se crean los dos comandos de las copias de trabajo de un proyecto, `npm run alistar` y `npm run iniciar`. Lo siguen el primer paso con código y el cambio que le agrega los comandos a un proyecto que ya tiene código. Además, `realizar-paso` sigue su sección «Las copias de un proyecto con subproyectos» en cada paso de un proyecto con subproyectos, para que cada copia de trabajo traiga solo los que toca.
- `Implementar Software.md`: Reglas comunes de programación que siguen los Implementadores de `realizar-paso` y la sesión de `realizar-cambio` (diseño, linter, pruebas enfocadas, inspección con capturas, `npm run iniciar`, registros y cierre de procesos).
- `Gestión de Ideas.md`: Cómo se guardan y trasladan las ideas del proyecto. Lo consulta `incluir-idea` al registrar lo que decide el Director, `crear-paso` al trasladar la idea que convierte en paso, y `realizar-cambio` y `realizar-ajuste` al realizar directamente una idea aprobada.
- `Gestión de Decisiones.md`: Cómo se numera una decisión, también en un subproyecto, cómo se corrige una que todavía no se subió y cómo se cambia una que ya se subió. Lo siguen `Gestión de Ideas.md` y `configurar-subproyecto` al registrar una decisión, y cualquier sesión que cambie `Decisiones.md`.
- `Gestión de Tareas.md`: Cómo se guarda una tarea en `Tareas Pendientes.md` y qué se hace al completarla, como pasarla a `Tareas Terminadas.md`. Lo sigue `incluir-idea` al guardar una tarea, y cualquier sesión que complete una.
- `Gestión de Contactos.md`: Cómo se llena `Contactos.md`, el documento de las bases con las personas del proyecto y los contactos de afuera, qué datos entran y cómo sabe la IA el nombre de quien confirma algo. Lo siguen `Gestión de Pasos.md` y `Gestión de Tareas.md`, y cualquier sesión que guarde un contacto.
- `Gestión de Pasos.md`: Cómo se resuelve lo que le falta definir a un paso, cómo se marcan sus criterios, incluidos los que confirma una persona, y cómo se cierra. Lo sigue `realizar-paso` al empezar y al cerrar un paso, y cualquier sesión que marque un criterio como terminado.
- `Gestión de Bases.md`: Cómo se actualizan las bases cuando un cambio lo justifica (criterios, choques y valores del Verificador), y cómo comprueban las habilidades que las bases estén bien citadas con `Programas/Bases/Comprobar.mjs`.
- `Escribir el Resumen.md`: Cómo escriben `realizar-paso` y `realizar-cambio` el resumen de un paso o de un cambio, con sus secciones, y su fila de `Historial/Métricas.csv`.
- `Rondas de Diseño.md`: Cómo trabajan `explorar-marca`, `explorar-logo` y `explorar-diseno-web`: en rondas, con un agente por opción, las fuentes de las referencias y la página de comparación.
- `Llenar las Plantillas.md`: Cuándo y cómo se llena con el Director lo que en las bases de un proyecto todavía es plantilla, entre corchetes dobles. Lo siguen `realizar-paso`, `realizar-cambio` y `explorar-diseno-web` antes de trabajar en la interfaz, y lo nombran el aviso de cada plantilla y `Gestión de Bases.md`.
- `Comprobar Preferencias.md`: Cómo comprueba una habilidad las preferencias del Director antes de empezar, y qué hace si están mal o si la sesión no es la que piden.

## Cómo saber que es un enlace

El Explorador lo muestra como una carpeta normal y no dice a dónde apunta. En PowerShell, este comando sí lo muestra, con `<JUNCTION>` y el destino entre corchetes:

```
cmd /c dir "$env:USERPROFILE\.codex\skills"
```

## Cómo agregar otra habilidad

1. Crear su carpeta aquí, con su `SKILL.md`, y anotarla en «Las habilidades» de este archivo.
2. Volver a correr `node "Programas/Agents Global/Instalar.mjs"` en la carpeta de Trabajo Agéntico. Crea en Claude y en Codex los enlaces de las habilidades que todavía no los tienen, después de pedir permiso en una ventana. Se puede correr desde la terminal de Claude o de Codex, porque no instala ningún programa. En los demás computadores se corre después de traer los cambios de Trabajo Agéntico.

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

## De dónde sacar habilidades de otros

Para una tarea puntual, como de mercadeo, de ventas o de finanzas, puede servir una habilidad de estos catálogos, tal cual o adaptada. Se copia a su carpeta aquí, con el archivo de la licencia de su repositorio, y queda como una habilidad propia: se edita aquí y se enlaza como dice «Cómo agregar otra habilidad». El primero que se mira es el de Anthropic, porque es el oficial.

- **[knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins), de Anthropic:** Un complemento por área para Claude Cowork, como ventas, finanzas, legal, mercadeo, diseño, recursos humanos, soporte, datos y producto. Su licencia, Apache 2.0, pide además avisar en cada archivo lo que se le cambió.
- **[alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills):** Un catálogo grande, de ingeniería, mercadeo, producto, cumplimiento, finanzas, operaciones, investigación y asesoría para la gerencia. Su licencia es MIT.
- **[borghei/Claude-Skills](https://github.com/borghei/Claude-Skills):** Otro catálogo grande, de áreas parecidas, que trae también agentes y herramientas en Python, entre ellas unas para LinkedIn. Su licencia es MIT con Commons Clause, que no deja vender las habilidades ni cobrar por un servicio que dependa de ellas.
- **[phuryn/product-engineering](https://github.com/phuryn/product-engineering), de The Product Compass:** 43 habilidades en seis paquetes, para llevar un producto con agentes de programación desde la idea hasta los primeros clientes, pensadas para quien revisa el producto y no el código. Hay habilidades para decidir qué construir, como los segmentos, la competencia y la propuesta de valor, para revisar y lanzar una aplicación hecha con IA, con auditorías de seguridad y de rendimiento, para trabajar con varios agentes, para montar un SaaS con Next.js, Supabase, Clerk y Netlify, y para que un texto no suene escrito por una IA. Su compañero, [phuryn/pm-skills](https://github.com/phuryn/pm-skills), trae más de 100 habilidades de gestión de producto. Los dos tienen licencia MIT.
- **[slavingia/skills](https://github.com/slavingia/skills):** Habilidades para emprender un negocio, como validar la idea, conseguir los primeros clientes y poner los precios, sacadas del libro The Minimalist Entrepreneur, de Sahil Lavingia. No tiene licencia, así que no se puede copiar: solo se le toman ideas.
- **[cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill), de Cloudflare:** Una habilidad de auditoría de seguridad profunda en seis fases con subagentes paralelos, libro de cobertura, validación adversarial (otro agente intenta refutar cada hallazgo) y validadores en Node sin dependencias. Cubre web, nube, aislamiento de datos, aplicaciones de escritorio e IA/LLM, pensada para correr bajo demanda antes de salir a producción o de forma periódica en proyectos con usuarios o datos sensibles (no en cada paso). Su licencia es MIT y se instala con `npx skills add https://github.com/cloudflare/security-audit-skill --skill security-audit`.

## Cómo quitar un enlace sin perder la habilidad

Solo con este comando de PowerShell, que quita el enlace y deja intacta la habilidad de aquí:

```
cmd /c rmdir "$env:USERPROFILE\.codex\skills\nombre"
```

Nunca con un borrado recursivo, como `Remove-Item -Recurse` o borrar una carpeta que tenga el enlace adentro: se llevaría también la habilidad de aquí.

Para quitar de una vez los enlaces de todas las habilidades de aquí, junto con lo demás que Trabajo Agéntico conectó a Claude y a Codex, se corre `node "Programas/Agents Global/Restaurar.mjs"`, como explica `Programas/Índice.md`.

## Si se mueve Trabajo Agéntico

Se arregla como explica «Si se mueve Trabajo Agéntico», en `Locales/Índice.md`.
