---
name: ayuda
description: Muestra un resumen corto de los comandos disponibles de Trabajo Agéntico, sugiere el siguiente paso según el estado del proyecto actual e invita a preguntar por cualquiera en detalle. Úsala cuando el Director escriba /ayuda o pregunte qué comandos existen o cómo empezar.
---

> **Activación implícita:** Si el Director no te invocó explícitamente (con `/ayuda`, `/trabajo-agentico:ayuda`, `$trabajo-agentico:ayuda`, `$ayuda` o desde `/skills`), comprueba primero que el proyecto actual esté conectado (tiene la sección `## Trabajo Agéntico` en el `AGENTS.md` actual o en el de la raíz del proyecto al que remite un subproyecto). Si no está conectado, detente aquí sin cargar el núcleo ni iniciar ninguna configuración.

> **Núcleo de Trabajo Agéntico:** Si todavía no cargaste el núcleo en esta sesión (o vienes de una compactación), lee primero `../trabajo-agentico/SKILL.md` respecto a la carpeta de este `SKILL.md`. Resuelve las rutas relativas a recursos del paquete (`../../Comunes/...`, `../../Programas/...`, `../../Plantillas/...`, `../...`, `./...`) respecto al archivo del paquete que las contiene (las rutas del proyecto como `Bases/`, `Archivos/` y `Temporal/` parten siempre de la raíz del proyecto), e invoca cada `Programas/*.mjs` por su ruta absoluta entre comillas desde la raíz del proyecto.

# Ayuda

Muestra al Director una guía rápida de los comandos disponibles, sin muros de texto.

## Cómo responder

1. **Presenta los comandos agrupados por momento**, con una sola línea por comando:

   - **Empezar:**
     - `/configurar-proyecto`: Prepara un proyecto nuevo o existente con Trabajo Agéntico.
     - `/configurar-subproyecto`: Agrega una parte propia al proyecto (como su sitio web o aplicación).
   - **Ideas y bases:**
     - `/incluir-idea`: Agrega una idea o decisión a las bases, o quita algo del plan.
     - `/crear-paso`: Convierte ideas aprobadas en el siguiente paso listo para ejecutar.
     - `/auditar-bases`: Revisa si las bases tienen huecos, contradicciones o reglas sueltas.
   - **Trabajar:**
     - `/realizar-paso`: Ejecuta el siguiente paso pendiente con plan, implementación y revisión.
     - `/realizar-cambio`: Hace un cambio directo que necesita pruebas, sin pasar por un paso completo.
     - `/realizar-ajuste`: Hace un ajuste rápido que se comprueba con solo mirarlo (como un texto o color).
   - **Revisar y explorar:**
     - `/revisar-y-corregir`: Revisa los cambios actuales y corrige lo que encuentre.
     - `/auditar-trabajo-vs-bases`: Comprueba si lo construido coincide con lo que dicen las bases.
     - `/limpiar-pruebas`: Limpia o reorganiza pruebas acumuladas.
     - `/explorar-marca`, `/explorar-logo`, `/explorar-diseno-web`: Exploran opciones visuales de marca, logotipo o diseño web.

2. **Incluye este glosario breve**, con una frase por término.

   - **Director:** Tú. Quien define qué se quiere lograr, toma las decisiones y aprueba el trabajo.
   - **Bases:** Documentos que dicen qué es el proyecto, qué se decidió y qué se va a hacer.
   - **Habilidad:** Instrucciones que sigue la IA para hacer una tarea con el método, como convertir una idea aprobada en un paso con `/crear-paso`.
   - **Paso:** Tanda grande de trabajo planeada, con un resultado claro y criterios para comprobarlo.
   - **Cambio:** Trabajo mediano que necesita pruebas, como corregir una fórmula.
   - **Ajuste:** Trabajo pequeño que se comprueba con solo mirarlo, como corregir una errata.
   - **Criterios de aceptación:** Condiciones que deben cumplirse para dar un paso por terminado.
   - **Verificador:** Programa que comprueba automáticamente si el trabajo cumple las reglas del proyecto y pasa sus pruebas, e indica qué falló.

3. **Sugiere el siguiente paso según el proyecto actual:**
   - Si estás en una carpeta sin `Bases/`, dile que puede empezar con `/configurar-proyecto`.
   - Si hay `Bases/Pasos Pendientes.md` con un paso pendiente, menciónalo y sugiere `/realizar-paso`.
   - Si no hay pasos pendientes pero sí ideas en `Bases/Ideas Aprobadas.md` o `Bases/Ideas Propuestas.md`, sugiere `/crear-paso` o `/incluir-idea`.

4. **Cierra invitando a preguntar:**
   - Termina con algo como: «Pregúntame sobre cualquiera de estos comandos si quieres saber más o ver un ejemplo».
