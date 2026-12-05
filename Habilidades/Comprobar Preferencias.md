# Comprobar Preferencias

Así comprueba una habilidad de Trabajo Agéntico las preferencias del Director, `<Trabajo Agéntico>/Locales/Preferencias.json`, antes de empezar. Las claves se explican en `<Trabajo Agéntico>/Locales/Índice.md`.

Corre este programa con tu modelo y tu razonamiento:

```
node "<Trabajo Agéntico>/Programas/Preferencias/Comprobar.mjs" --modelo <tu modelo> --razonamiento <tu razonamiento>
```

Tu modelo va con su nombre completo, como `claude-opus-5-5`. Saca tu modelo y tu razonamiento de los datos de la sesión que da tu programa, con los mismos nombres del selector de la ventana: en la app de escritorio de Claude, con la herramienta `get_session` y la sesión `self`, que dice `model` y `effort`. Si no sabes con certeza tu razonamiento, pregúntaselo al Director.

- **Si sale con el código 1:** Las preferencias están mal. Detente y muéstrale al Director lo que dice el programa, con el enlace a `Preferencias.json`.
- **Si sale con el código 2:** Tu sesión no es la que piden las preferencias. Detente y dale dos opciones: cambiar el modelo o el razonamiento en la ventana de tu programa, o cambiar las preferencias, con el enlace a `Preferencias.json`.
- **Si pasa:** Te muestra lo que piden las preferencias, y lo sigues en toda la habilidad. Cada familia sale con el nombre exacto de su versión de hoy, el que le da `<Trabajo Agéntico>/Programas/Preferencias/Modelos.json`: con ese se llama a los revisores y se lanzan los agentes de Codex, y con la familia (como `sonnet`), los de Claude, que no aceptan el nombre exacto. En una parada activada esperas al Director, y en una desactivada sigues solo. Respeta también el resto de límites que muestran las preferencias: el techo de vueltas de cada revisor, si las pruebas gemelas están activadas, el tamaño mínimo para abrir una etapa propia y si conviene sugerir los MCP de diseño. Antes de lanzar agentes o de llamar a un revisor, dile al Director con qué modelo y con qué razonamiento va cada uno, con el enlace a `Preferencias.json`, dentro de lo que ya le muestras antes de empezar, como el plan de un paso o el encargo de una exploración de diseño. No es un mensaje aparte ni una parada.
