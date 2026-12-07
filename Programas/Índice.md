# Programas

Aquí van los programas de Trabajo Agéntico: código que ejecuta el computador, a diferencia de las habilidades, que son programas escritos en español que ejecuta la IA. Lo que hace un programa no gasta tókenes y sale siempre igual, porque no interpreta nada: por eso sirve para la parte del trabajo que no necesita criterio, y la IA queda para la que sí lo necesita. Es el mismo principio del Verificador, llevado más allá de las comprobaciones.

Un programa puede llamar a la IA, o a una habilidad, para la parte que necesita criterio, o puede correr solo, de principio a fin, y entregarle al Líder solo el resultado. Si lo usa una habilidad, la habilidad lo nombra en el paso donde lo necesita, como nombra los archivos con instrucciones comunes de `Comunes/`.

Los programas de aquí son de Trabajo Agéntico y se usan desde aquí, sin copiarlos. Lo que es de un solo proyecto, como su Verificador o los comandos de sus copias de trabajo, va en la carpeta de ese proyecto.

Los que hay hoy:

- `Bases/`: Los programas de las bases de los proyectos:
  - `Comprobar.mjs`: Comprueba las citas de las bases de un proyecto: que cada enlace y cada documento nombrado existan, que cada sección citada esté en su documento, que cada índice nombre los documentos de su carpeta y que cada idea aprobada para más adelante tenga su cita en su documento dueño. Con subproyectos, un documento citado por su nombre se busca primero en la carpeta de quien lo cita y después en las de arriba, y en cada subproyecto también revisa su índice, sus decisiones y sus ideas aprobadas.

    No juzga lo que dicen. Sale con el código 1 si encuentra citas rotas. Lo corren las habilidades listadas en `Comunes/Índice.md`, desde la raíz del proyecto, como dice `Comunes/Gestión de Bases.md`. Solo necesita Node.
- `Compartir/`: Los programas para compartir un proyecto sin el historial (`Historial/`), las bases ni referencias a Trabajo Agéntico, y el mismo Trabajo Agéntico sin lo de su desarrollo:
  - `Copiar.mjs`: Copia los archivos de un proyecto, tal como están en su carpeta, al clon de su repositorio público, sin las bases, el historial (`Historial/`), el `.ignore`, la carpeta `Archivos` ni `Fuera de Git.md`, y sin la sección de Trabajo Agéntico de su `AGENTS.md` ni los bloques de las bases, el historial y `Archivos` de su `.gitignore`. Omite lo que Git ignora en el origen y los archivos de claves que el método prohíbe leer, aunque falte la regla en `.gitignore`.

    Antes de hacer cambios, comprueba que la carpeta pública sea un repositorio de git sin cambios pendientes y prepara la copia. Conserva los archivos que Git ignora en el destino, como `.vs/`. No prepara, no confirma ni sube nada: muestra lo que cambió, y el Director lo revisa y lo sube. Se corre por su ruta absoluta entre comillas (resolviendo `./Compartir/Copiar.mjs` respecto a este archivo): `node "<ruta absoluta a ./Compartir/Copiar.mjs>" "carpeta del proyecto" "carpeta del proyecto pública"`.
- `Preferencias/`: Los programas de las preferencias del Director:
  - `Comprobar.mjs`: Comprueba `~/.trabajo-agentico/Preferencias.json` (corriéndolo sin bandera): que tenga sus partes, que cada familia sea una de las de su programa en `Modelos.json`, que el razonamiento esté entre los que Trabajo Agéntico acepta para ese programa (o para esa familia si restringe sus niveles, como `carbon` en Antigravity) y que la parada de antes de subir esté activada. Para los demás modelos sin restricción propia, si un modelo no tiene el nivel que se le pide, su programa puede usar uno menor.

    Si recibe el modelo y el razonamiento de la sesión, comprueba también que sean los que piden para el Líder, con el nombre exacto que `Modelos.json` le da a su familia. Si el programa de la sesión no los expone (como Antigravity), recibe `--programa` y comprueba al menos que esa sección exista en `Preferencias.json`. Sale con el código 1 si las preferencias están mal, y con el 2 si la sesión no es la que piden. Lo corren las habilidades que usan preferencias, al empezar, como dice `Comunes/Comprobar Preferencias.md`. Solo necesita Node.
  - `Modelos.json`: Las familias de los modelos de cada programa, como `opus` o `sol`, con el nombre exacto de su versión de hoy, y los razonamientos que Trabajo Agéntico acepta para cada programa. Las preferencias dicen la familia, así que cuando sale una versión nueva se cambia solo aquí.

Cada programa entra cuando hace falta de verdad, y este archivo dice lo que hace.
