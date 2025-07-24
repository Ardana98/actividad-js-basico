# Soluciones de Problemas Fundamentales de JavaScript
Este repositorio contiene las soluciones a dos problemas de programación fundamentales en JavaScript, enfocados en el uso de variables, sentencias condicionales, funciones y la lógica de control de flujo.

## 📝 Descripción de los Problemas y Soluciones

### Problema 1: Convertidor de Dólares a Pesos Chilenos (CLP)

**Objetivo:** Crear una función que convierta un monto en dólares (USD) a pesos chilenos (CLP), utilizando un tipo de cambio fijo de 745.

**Requerimientos Clave:**

La función debe aceptar solo montos numéricos válidos (permitiendo decimales para los centavos).

Debe manejar casos de entrada incorrecta (ej. texto, valores nulos) devolviendo un mensaje de error claro.

Debe asegurar que el monto no sea negativo.

El resultado en CLP debe ser redondeado a un número entero, ya que los pesos chilenos no usan centavos.

**Archivo:** `js/problema-1.js`

**Conceptos JavaScript Demostrados:**

Declaración de funciones con parámetros.

Uso de variables const y let con alcance local.

Sentencias condicionales if para el control de flujo y la validación de datos.

Uso de operadores lógicos (||) para combinar condiciones.

Funciones de utilidad de JavaScript como isNaN() y typeof para validación.

Operaciones aritméticas básicas.

Métodos matemáticos (Math.round()) para formateo de números.

Retorno de valores (return) y mensajes de error.

Formateo de salida para la consola con console.log() y plantillas literales (`).

Formateo de números para un locale específico con .toLocaleString('es-CL').

### Problema 2: Evaluación de Requisitos para Subsidio de Arriendo

**Objetivo:** Desarrollar una función que evalúe si un postulante cumple con los criterios de elegibilidad para el "Subsidio de Arriendo de Vivienda" en Chile, según los requisitos definidos.

**Requisitos del Subsidio (criterios):**

Ser mayor de 18 años.

Contar con cédula de identidad vigente.

Acreditar ahorro mínimo de 4 UF.

Pertenecer hasta el 70% más vulnerable de la población según el Registro Social de Hogares.

**Archivo:** `js/problema-2.js `

**Conceptos JavaScript Demostrados:**

Declaración de funciones con múltiples parámetros.

Uso de variables const para definir umbrales y requisitos.

Múltiples sentencias condicionales if para evaluar cada requisito de forma secuencial.

Uso del operador lógico "NO" (!) para negar condiciones booleanas.

Retorno de objetos literales ({}) con múltiples propiedades (cumple, mensaje) para proporcionar resultados estructurados y detallados, indicando si el postulante cumple y, si no, el motivo.

Diseño de casos de prueba exhaustivos para verificar el cumplimiento y no cumplimiento de cada requisito, incluyendo casos de borde.

## 🚀 Cómo Ejecutar y Probar el Código
Puedes probar estas soluciones de dos maneras:

**1. Con Node.js**

Asegúrate de tener Node.js instalado.

Clona o descarga este repositorio.

Abre tu terminal y navega hasta la carpeta principal del proyecto (Actividad-js-basico).

Bash
cd [ruta_a_tu_carpeta]/Actividad-js-basico
Ejecuta los archivos especificando la subcarpeta js:

Bash
node js/problema-1.js
node js/problema-2.js
Los resultados se mostrarán en la terminal.

**2. En la Consola del Navegador**

Esta opción no requiere instalación adicional.

Abre tu navegador (Chrome, Firefox, Safari, etc.).

Abre las Herramientas de Desarrollador (presiona F12 o clic derecho > "Inspeccionar").

Ve a la pestaña "Console" (Consola).

Abre el archivo .js que quieres probar en un editor de texto.

Copia todo el contenido del archivo.

Pega el código directamente en la Consola del navegador y presiona Enter.

Los resultados se mostrarán en la consola del navegador.

