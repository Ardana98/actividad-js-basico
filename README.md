# Soluciones de Problemas de Arreglos e Iteración en JavaScript

Este repositorio contiene las soluciones a una serie de problemas de programación fundamentales en JavaScript, enfocados en el uso de **estructuras de tipo arreglo (Arrays)** y **sentencias iterativas (bucles)** para el control del flujo de algoritmos. Cada problema ha sido resuelto con un enfoque en la claridad del código y la robustez de la lógica para manejar diversos escenarios, incluyendo validación de entradas.

## 📝 Descripción de los Problemas y Soluciones

### Problema 1: Creación de Arreglo con Progresión Geométrica

**Objetivo:** Crear una función que, dado un número `n`, genere un arreglo de esa longitud donde cada posición contenga el doble del valor anterior, comenzando con `1` en la primera posición.

**Requerimientos Clave:**
* La función recibe un número `n` que determina el largo del arreglo.
* El primer elemento del arreglo debe ser `1`.
* Cada elemento subsiguiente debe ser el doble del anterior.
* La función debe manejar casos donde `n` no sea un número positivo.

**Archivo:** `js/problema-1.js` 

**Conceptos JavaScript Demostrados:**
* Declaración e inicialización de arreglos (`[]`).
* Uso del método `Array.prototype.push()` para añadir elementos a un arreglo.
* Sentencias iterativas (`for` loop) para controlar el flujo y generar una secuencia.
* Acceso al último elemento de un arreglo (`arreglo[arreglo.length - 1]`).
* Validación de tipo (`typeof`) y rango de entrada.

### Problema 2: Obtener el Mayor Número en un Arreglo

**Objetivo:** Desarrollar una función que, dado un arreglo de 10 números, encuentre y devuelva el mayor número contenido en él.

**Requerimientos Clave:**
* La función recibe un arreglo de números como parámetro.
* El arreglo de entrada se espera que tenga un largo de 10.
* Debe recorrer el arreglo para comparar cada número y determinar el mayor.
* Incluye validaciones para asegurar que la entrada sea un arreglo válido y tenga la longitud esperada.

**Archivo:** `js/problema-2.js`

**Conceptos JavaScript Demostrados:**
* Inicialización de una variable para almacenar el valor máximo encontrado.
* Recorrido de arreglos con sentencias iterativas (`for` loop).
* Sentencias condicionales (`if`) para realizar comparaciones dentro del bucle.
* Actualización de variables basada en condiciones.
* Validación de entrada (`Array.isArray()`, `length`).

### Problema 3: Obtener Día de la Semana por Número

**Objetivo:** Crear una función que, dado un arreglo de strings con los días de la semana, permita obtener un día específico si se recibe su número correspondiente (Ej: 1 = Lunes, 7 = Domingo).

**Requerimientos Clave:**
* La función recibe un número entero del 1 al 7.
* Utiliza un arreglo predefinido de strings para los días de la semana.
* Realiza el mapeo entre el número recibido (base 1) y el índice del arreglo (base 0).
* Incluye validación para asegurar que el número de entrada sea válido y esté dentro del rango correcto.

**Archivo:** `js/problema-3.js`

**Conceptos JavaScript Demostrados:**
* Uso de arreglos (`const diasSemana = [...]`) para almacenar datos relacionados.
* Acceso directo a elementos de un arreglo por su índice (`arreglo[indice]`).
* Transformación de datos (número base 1 a índice base 0) para acceder a la posición correcta.
* Validación de rango numérico y tipo de entrada.

### Problema 4: Búsqueda de un Elemento en un Arreglo

**Objetivo:** Desarrollar una función que permita buscar un número específico dentro de un arreglo de números.

**Requerimientos Clave:**
* La función recibe un arreglo de números y el número a buscar.
* El arreglo solo contendrá números y tendrá un largo máximo de 100.
* Debe devolver `true` si el elemento se encuentra y `false` en caso contrario.
* La búsqueda debe ser eficiente, deteniéndose una vez que el elemento es encontrado.
* Incluye validaciones para el arreglo (tipo, largo) y para el elemento a buscar (tipo).

**Archivo:** `js/problema-4.js`

**Conceptos JavaScript Demostrados:**
* Uso de bucles `for...of` para iterar sobre los valores de un arreglo.
* Sentencias condicionales (`if`) para comparar elementos.
* Control de flujo mediante `return true` para salir de la función y del bucle inmediatamente al encontrar el elemento.
* Devolución de un valor booleano (`true`/`false`) como resultado de la búsqueda.
* Validación de parámetros y manejo de casos de borde.

### Problema 5: Ordenamiento Ascendente de un Arreglo de Números

**Objetivo:** Crear una función que, dado un arreglo de números desordenados, los ordene de forma ascendente.

**Requerimientos Clave:**
* La función recibe un arreglo de números.
* Debe devolver un nuevo arreglo con los números ordenados ascendentemente, sin modificar el arreglo original.
* Incluye validaciones básicas para el arreglo de entrada.

**Archivo:** `js/problema-5.js`

**Conceptos JavaScript Demostrados:**
* Uso del método `Array.prototype.sort()` para ordenar arreglos.
* Implementación de una **función de comparación personalizada** (`(a, b) => a - b`) para ordenar números correctamente (superando el comportamiento predeterminado alfabético de `sort()`).
* Creación de una copia superficial de un arreglo (`[...arreglo]`) para evitar modificar el original (inmutabilidad).
* Validación de tipo de arreglo y manejo de arreglos vacíos.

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
    cd [ruta_a_tu_carpeta]/Actividad JavaScript: Arreglos y Bucles
    ```
3.  Ejecuta cada problema individualmente usando el comando `node` y la ruta al archivo JavaScript:
    ```bash
    node js/problema-1.js
    node js/problema-2.js
    node js/problema-3.js
    node js/problema-4.js
    node js/problema-5.js
    ```

Los resultados de los `console.log()` de cada script se mostrarán directamente en la terminal.