# Soluciones de Problemas con Funciones en JavaScript
Este repositorio contiene las soluciones a una serie de problemas de programación, enfocados en el uso de `funciones para la reutilización de código y la implementación de lógica fundamental en JavaScript.` Cada problema ha sido resuelto con un enfoque en la claridad y la robustez, utilizando estructuras de control de flujo como bucles y sentencias condicionales para manejar diversos escenarios.

## 📝 Descripción de los Problemas y Soluciones

### Problema 1: Sumatoria de 1 hasta n

**Objetivo:** Construir una función que dado un número `n entero y menor que 100`, calcule la sumatoria de todos los números desde 1 hasta n.

**Requerimientos Clave:**

* La función recibe un número n.
* Utiliza un bucle para iterar desde 1 hasta n y acumular la suma.
* Incluye validaciones para asegurar que n sea un entero positivo y menor que 100.

**Archivo:** `js/problema-1.js`

**Conceptos JavaScript Demostrados:**
* Declaración de funciones y uso de parámetros.
* Variables de acumulación (contadores y sumatorias).
* Bucle for para realizar la iteración.
* Validación de entrada (Number.isInteger, typeof) y manejo de casos de borde.

### Problema 2: Número Primo

**Objetivo:** Construir una función que determine si un número es primo o no.

**Requerimientos Clave:**
* Un número es primo si solo es divisible por 1 y por sí mismo.
* La función recibe un número n.
* Debe devolver si el número es primo o no.
* Incluye manejo para casos especiales como 0, 1 y números negativos.

**Archivo:** `js/problema-2.js`

**Conceptos JavaScript Demostrados:**
* Bucle for para iterar a través de posibles divisores.
* Sentencia condicional (if) y el operador de módulo (%) para verificar la divisibilidad.
* Uso de return para salir de la función de forma temprana al encontrar un divisor.
* Lógica de casos especiales.

## Problema 3: Cuenta Regresiva

**Objetivo:** Crear una función que dado un número n entero y menor que 100, imprima la cuenta regresiva desde n hasta 1.

**Requerimientos Clave:**
* La función recibe un número n.
* La salida debe ser impresa en la consola, un número por línea.
* El bucle debe ir en orden descendente.
* Incluye validación para el número de entrada.

**Archivo:** `js/problema-3.js`

**Conceptos JavaScript Demostrados:**

* Uso de bucle for con un contador decreciente (i--).
* Uso de console.log() para imprimir la salida dentro del bucle.
* Validación de entrada y uso de return para detener la función en caso de error.

### Problema 4: Sumatoria de Números Pares

**Objetivo:** Construir una función que dado un número n entero, mayor que 10 y menor que 1000, calcule la sumatoria de todos los números pares contenidos en ese rango.

**Requerimientos Clave:**

* La función recibe un número n.
* La sumatoria debe incluir solo los números que son pares.
* Utiliza un bucle para recorrer los números y una condición para identificar los pares.
* Incluye validación para el número de entrada.

**Archivo:** `js/problema-4.js`

**Conceptos JavaScript Demostrados:**

* Combinación de bucle for y sentencia condicional if.
* Uso del operador de módulo (%) para comprobar la paridad de un número.
* Variables de acumulación para la sumatoria.

## Problema 5: Tabla de Multiplicar

**Objetivo:** Crear una función que, dado un número n, imprima la tabla de multiplicar de dicho número hasta el 12.

**Requerimientos Clave:**

* La función recibe un número n.
* El bucle debe ir de 1 a 12.
* La salida debe mostrar el resultado de la multiplicación de forma legible en la consola.

**Archivo:** `js/problema-5.js`

**Conceptos JavaScript Demostrados:**

* Se incluye validación para asegurar que n sea un número entero positivo.
* Uso de bucle for con un rango definido (1 a 12).
* Uso de console.log() con plantillas de string (template literals) para un formato de salida claro.
* Validación de entrada.

### Problema 6: Ordenamiento Ascendente de un Arreglo de Números

**Objetivo:** Crear un programa que, dado un arreglo de números desordenados, los ordene de forma ascendente.

**Requerimientos Clave:**

* La función recibe un arreglo de números.
* Debe devolver un nuevo arreglo con los números ordenados ascendentemente, sin modificar el arreglo original.
* Incluye validaciones básicas para el arreglo de entrada.

**Archivo:** `js/problema-6.js`

**Conceptos JavaScript Demostrados:**

* Uso del método Array.prototype.sort() para ordenar arreglos.
* Implementación de una función de comparación personalizada ((a, b) => a - b) para ordenar números correctamente.
* Creación de una copia superficial de un array ([...arreglo]) para evitar modificar el original (inmutabilidad).
* Validación de tipo de array (Array.isArray()) y manejo de arrays vacíos.

## 🚀 Cómo Ejecutar y Probar el Código
Puedes revisar y probar estas soluciones directamente desde la consola de tu navegador o usando Node.js.

**1. Usando un Archivo HTML (para Revisión Rápida)**

Esta es la forma más directa de ver los resultados de todos los problemas sin necesidad de instalaciones adicionales.

1.  Abre el archivo `index.html` directamente en tu navegador web preferido (doble clic o arrástralo a la ventana del navegador).
2.  Una vez que la página cargue, abre las **Herramientas de Desarrollador** de tu navegador:
    * Windows/Linux: Presiona `F12` o `Ctrl + Shift + I`.
    * Mac: Presiona `Cmd + Opt + I`.
3.  Dirígete a la pestaña "**Console**" (Consola). Aquí verás la salida detallada de cada problema, incluyendo todos los ejemplos de uso y pruebas definidos en cada archivo JavaScript.

**2. Con Node.js (Para Ejecución Directa de Scripts)**

Si prefieres ejecutar los scripts directamente desde tu terminal y tienes Node.js instalado:

1.  Abre tu terminal o línea de comandos.
2.  Navega hasta la carpeta principal de tu proyecto. Por ejemplo:
    ```bash
    cd [ruta_a_tu_carpeta]/Actividad.js-basico
    ```
3.  Ejecuta cada problema individualmente usando el comando `node` y la ruta al archivo JavaScript:
    ```bash
    node js/problema-1.js
    node js/problema-2.js
    node js/problema-3.js
    node js/problema-4.js
    node js/problema-5.js
    node js/problema-6.js
    ```

Los resultados de los `console.log()` de cada script se mostrarán directamente en la terminal.


