IA_HISTORY.md — Registro de Uso de IA
Alumno/a: Micaela Sofía Franco Torres

Fecha: 23 de abril de 2026

Prompt 1
Momento del proceso Lo usé al inicio del examen, cuando tenía el código base lleno de errores y necesitaba transformar la estructura de puros <div> en un sitio web que fuera semántico y cumpliera con las normas de accesibilidad.

Lo que le pedí a la IA "Pasame el html correcto y style se abre otroo... de un código que tiene puros divs y errores de accesibilidad."

Análisis del resultado obtenido La IA propuso una reestructuración completa utilizando etiquetas de HTML5 como <header>, <nav>, <main> y <section>. El enfoque fue separar las áreas del personaje, las estadísticas y el formulario de desafío en bloques independientes y lógicos. El resultado fue muy útil como punto de partida porque organizó el contenido de manera jerárquica, algo que era difícil de visualizar con tantos <div> anidados.

Qué debí corregir manualmente y por qué Detecté que la IA había usado clases muy genéricas que no coincidían con el diseño que yo quería mantener para el examen. Tuve que revisar el código en el editor y cambiar manualmente los nombres de las clases para que fueran más descriptivos y se alinearan con mi estructura de CSS. Además, me aseguré de que cada imagen tuviera un atributo alt específico y no uno genérico, para garantizar que el sitio realmente pasara las pruebas de accesibilidad para lectores de pantalla.

Prompt 2
Momento del proceso Lo utilicé en la etapa final del examen, cuando necesitaba implementar la lógica de JavaScript para las estadísticas y funciones de combate del personaje.

Lo que le pedí a la IA "Mejorar la lógica de JavaScript para las stats y funciones." (Refiriéndose a las funciones calculateDamage, isAlive, etc.)

Análisis del resultado obtenido La IA generó las funciones requeridas utilizando una mezcla de funciones declaradas y funciones de flecha (arrow functions) tal como pedía la consigna. Tomó un enfoque modular, separando la declaración de variables del procesamiento de la lógica y la visualización en consola. Me resultó muy útil para entender cómo estructurar el flujo de los datos del personaje hacia las funciones de cálculo.

Qué debí corregir manualmente y por qué Al leer el código generado, noté que la IA había inventado nombres de variables largos como charName o isStunnedStatus que no seguían exactamente el listado de la consigna. Corregí esto manualmente cambiando los nombres a name, health y mana para cumplir estrictamente con los requisitos del examen y evitar confusiones en la corrección. También ajusté la lógica del console.log para que los mensajes fueran más claros al momento de revisarlos en las DevTools del navegador.

Reflexión final
La IA suele repetir errores en la precisión de los nombres de las variables y a veces omite detalles específicos de la consigna si no se le repiten constantemente. Por otro lado, resolvió muy bien la estructura del Layout con Grid y Flexbox desde el primer intento, lo que me ahorró mucho tiempo de maquetación. La próxima vez, intentaré ser más específica en mis prompts sobre las restricciones de nombres de variables para no tener que hacer tantas correcciones manuales al final.