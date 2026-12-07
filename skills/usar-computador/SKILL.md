---
name: usar-computador
description: Usa el control del computador de Codex para interactuar con aplicaciones o navegadores. Aplícala siempre que Codex use computer use, también cuando sea solo una parte de otra tarea.
---

> **Activación implícita:** Si el Director no te invocó explícitamente (con `/usar-computador`, `/trabajo-agentico:usar-computador`, `$trabajo-agentico:usar-computador`, `$usar-computador` o desde `/skills`), comprueba primero que el proyecto actual esté conectado (tiene la sección `## Trabajo Agéntico` en el `AGENTS.md` actual o en el de la raíz del proyecto al que remite un subproyecto). Si no está conectado, detente aquí sin cargar el núcleo ni iniciar ninguna configuración.

> **Solo Codex:** Esta habilidad aplica únicamente al control del computador de Codex.

> **Núcleo de Trabajo Agéntico:** Si todavía no cargaste el núcleo en esta sesión (o vienes de una compactación), lee primero `../trabajo-agentico/SKILL.md` respecto a la carpeta de este `SKILL.md`. Resuelve las rutas relativas a recursos del paquete (`../../Comunes/...`, `../../Programas/...`, `../../Plantillas/...`, `../...`, `./...`) respecto al archivo del paquete que las contiene (las rutas del proyecto como `Bases/`, `Archivos/` y `Temporal/` parten siempre de la raíz del proyecto), e invoca cada `Programas/*.mjs` por su ruta absoluta entre comillas desde la raíz del proyecto.

# Usar el computador

Esta habilidad solo aplica a Codex. Léela antes de usar computer use, incluso si el control de la interfaz es solo una parte de la tarea.

1. Sigue la documentación y las instrucciones de la herramienta de computer use disponible. Maximiza la ventana principal de cada aplicación que lo permita antes de interactuar con ella.
2. Para seleccionar todo un texto, usa Ctrl derecho + A (`Control_R+a` en `@oai/sky`).
3. Al terminar toda la tarea de control de la interfaz, registra su finalización como indique la herramienta y reinicia cada sesión que hayas usado para liberar la captura que deja el borde amarillo en la pantalla. Si usaste `cua_repl`, ejecuta `cua_repl.js_reset`. Si usaste `node_repl` con `@oai/sky`, ejecuta `node_repl.js_reset`.
