# Soluciones de Problemas Fundamentales de JavaScript
Este repositorio contiene las soluciones a una serie de problemas de programación fundamentales en JavaScript, enfocados en el uso de variables, sentencias condicionales, funciones y la lógica de control de flujo. Cada problema ha sido resuelto con un enfoque en la claridad del código y la robustez de la lógica para manejar diversos escenarios, incluyendo casos de borde y validación de entradas.

## 📝 Descripción de los Problemas y Soluciones

### Problema 1: Números Favorables en Juego de Azar

**Objetivo:** Determinar si un número ingresado tiene "opciones de ganar" en un juego de azar, basándose en reglas específicas de rangos y valores fijos. La función debe validar que el número esté dentro del rango permitido del juego.

**Requerimientos Clave:**

El número debe ser mayor a 5 y menor a 15, O ser 70 O 55.

Validar que el número esté entre 1 y 100 (excluyendo 1).

La función debe devolver un mensaje claro indicando si el número tiene opciones de ganar o no es favorable.

**Archivo:** `js/problema-1.js `

**Conceptos JavaScript Demostrados:**

Uso de operadores lógicos (&&, ||) para combinar múltiples condiciones.

Sentencias condicionales (if/else) para bifurcar la lógica.

Validación de rango de entrada.

### Problema 2: Verificación de Año Bisiesto

**Objetivo:** Desarrollar una función que determine si un año es bisiesto según las reglas del calendario Gregoriano, incluyendo validaciones robustas para la entrada.

**Requerimientos Clave:**

Un año es bisiesto si es divisible entre 4 Y no divisible entre 100, O si es divisible entre 400.

Validar que el valor ingresado sea un número mayor o igual a cero. Si no es así, la función debe manejar el error sin realizar cálculos adicionales.

**Archivo:** `js/problema-2.js `

**Conceptos JavaScript Demostrados:**

Uso del operador módulo (%) para verificar divisibilidad.

Combinación compleja de operadores lógicos (&&, ||) con uso de paréntesis para definir la precedencia.

Validación exhaustiva de tipos (typeof), valores (isNaN) y rangos.

Manejo de casos de borde en las reglas de un año bisiesto.

### Problema 3: Análisis de Set de Tenis

**Objetivo:** Crear una función que determine el estado de un set de tenis (quién ganó, si sigue en juego o si el resultado es inválido) basándose en los juegos de cada jugador. Este problema incorpora reglas más complejas que requieren una lógica condicional detallada.

**Requerimientos Clave:**

Reglas de victoria: Ganar 6 juegos con 2 de ventaja, o llegar a 7 con 5 o 6 del rival.

Manejar el tie-break (7-6).

Identificar si el set aún no termina (ej. 5-5, 6-5).

Detectar resultados inválidos (ej. 8-6, 7-3).

Validar que los juegos sean números enteros no negativos.

Archivo: js/problema-3.js

**Conceptos JavaScript Demostrados:**

Diseño de lógica condicional multi-etapa con anidamiento y encadenamiento de if/else if.

Uso de funciones Math.abs() y Math.max() para simplificar cálculos.

Retorno de objetos literales estructurados ({ estado: "...", mensaje: "..." }) para proporcionar resultados ricos y detallados.

La importancia del orden de las comprobaciones en la lógica para asegurar la precisión.

Validación de números enteros con Number.isInteger().

## 🚀 Cómo Ejecutar y Probar el Código
Puedes revisar y probar estas soluciones de dos maneras: la más sencilla es abriendo el archivo HTML proporcionado, o directamente desde la línea de comandos con Node.js.

**1. Usando el Archivo HTML (para Revisión Rápida)**

Esta es la forma más directa de ver los resultados de todos los problemas sin necesidad de instalaciones adicionales.
Abre el archivo index.html directamente en tu navegador web preferido . Puedes hacer doble clic en él o arrastrarlo a la ventana del navegador.

Una vez que la página cargue, abre las Herramientas de Desarrollador de tu navegador:

Windows/Linux: Presiona F12 o Ctrl + Shift + I.

Mac: Presiona Cmd + Opt + I.

Dirígete a la pestaña "Console" (Consola). Aquí verás la salida detallada de cada problema (Problema 1, Problema 2, Problema 3), incluyendo todos los ejemplos de uso y pruebas definidos en cada archivo JavaScript.

**2. Con Node.js (Para Ejecución Directa de Scripts)**

Si prefieres ejecutar los scripts directamente desde tu terminal y tienes Node.js instalado:

Abre tu terminal o línea de comandos.

Navega hasta la carpeta principal de tu proyecto (Actividad-js-basico). Por ejemplo:

Bash
cd [ruta_a_tu_carpeta]/Actividad-js-basico
Ejecuta cada problema individualmente usando el comando node y la ruta al archivo JavaScript:

Bash
node js/problema-1.js
node js/problema-2.js
node js/problema-3.js
Los resultados de los console.log() de cada script se mostrarán en la terminal.

