# Comprobar Preferencias

Así comprueba una habilidad de Trabajo Agéntico las preferencias del Director, `~/.trabajo-agentico/Preferencias.json`, antes de empezar. Las claves se explican en `../Configuración.md`.

Corre este programa con tu modelo y tu razonamiento (resolviendo `../Programas/Preferencias/Comprobar.mjs` a su ruta absoluta respecto a este archivo, sin cambiar de directorio):

```
node "<ruta absoluta a ../Programas/Preferencias/Comprobar.mjs>" --modelo <tu modelo> --razonamiento <tu razonamiento>
```

Tu modelo va con su nombre completo, como `claude-opus-5-5`. Saca tu modelo y tu razonamiento de los datos de la sesión que da tu programa, con los mismos nombres del selector de la ventana: en la app de escritorio de Claude, con la herramienta `get_session` y la sesión `self`, que dice `model` y `effort`. Si tu programa te expone el modelo pero no el razonamiento, corre `Comprobar.mjs` solo con `--modelo <tu modelo>`. Si no te expone ninguno de los dos (como pasa en Antigravity), corre `Comprobar.mjs` solo con `--programa <tu programa>` (por ejemplo `--programa Antigravity`) para validar las preferencias y comprobar que tu programa tenga sección. En ningún caso le preguntes al Director qué modelo o razonamiento tiene activo.

- **Si sale con el código 1:** Las preferencias están mal. Detente y muéstrale al Director lo que dice el programa, con el enlace a `Preferencias.json`.
- **Si sale con el código 2:** Tu sesión no es la que piden las preferencias. Detente y dale dos opciones: cambiar el modelo o el razonamiento en la ventana de tu programa, o cambiar las preferencias, con el enlace a `Preferencias.json`.
- **Si pasa:** Te muestra lo que piden las preferencias, y lo sigues en toda la habilidad.
  - **Modelos de revisores y agentes:** Cada familia sale con el nombre exacto de su versión de hoy, según `../Programas/Preferencias/Modelos.json`. Con ese nombre exacto se llama a los revisores por terminal y se lanzan los agentes de Codex. Los agentes de Claude reciben la familia (como `sonnet`), porque no aceptan el nombre exacto. En Antigravity, sus subagentes solo aceptan categorías (`inherit`, `flash_lite`, `flash` o `pro`, sin selector propio de razonamiento): usa `inherit` únicamente cuando el Implementador pide el mismo modelo y el mismo razonamiento que el Líder (lo recomendado en Antigravity). Si pide otro modelo u otro razonamiento que la herramienta no permite fijar en el subagente, detente antes de lanzarlo y pídele al Director que elija si iguala el Implementador al Líder en `Preferencias.json` o si acepta una de esas categorías.
  - **Paradas y límites:** En una parada activada esperas al Director, y en una desactivada sigues solo. Respeta también el resto de límites que muestran las preferencias: el techo de vueltas de cada revisor, si las pruebas gemelas están activadas, el tamaño mínimo para abrir una etapa propia y si conviene sugerir los MCP de diseño.
  - **Aviso al Director:** Antes de lanzar agentes o de llamar a un revisor, dile al Director con qué modelo y con qué razonamiento va cada uno, con el enlace a `Preferencias.json`, dentro de lo que ya le muestras antes de empezar, como el plan de un paso o el encargo de una exploración de diseño. En Antigravity, cuando el Implementador usa `inherit` y el programa no expuso el modelo o el razonamiento activos de la sesión, aclara que se pidió ese valor en las preferencias y que el efectivo se hereda de la sesión. No es un mensaje aparte ni una parada.
