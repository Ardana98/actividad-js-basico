console.log("\n");
console.log("=====================================");
console.log("         PROBLEMA 5: ORDENAR NÚMEROS ");
console.log("=====================================");

function ordenarNumerosAscendentemente(arregloDeNumeros) {
    // 1. **Validación inicial del array :**
    if (!Array.isArray(arregloDeNumeros)) {
        console.warn("Advertencia: 'ordenarNumerosAscendentemente' requiere un arreglo de números.");
        return []; // Devolver un array vacío si la entrada no es válida
    }

    // Si el array está vacío, no hay nada que ordenar, así que lo devolvemos tal cual.
    if (arregloDeNumeros.length === 0) {
        return [];
    }

    // 2. **Crear una copia del arreglo original (Buena Práctica):**
    // Uso el operador 'spread' (...).
    const arregloCopia = [...arregloDeNumeros];

    // 3. **Ordenar el arreglo usando el método 'sort()' con una función de comparación:**
    //    Por defecto, 'sort()' ordena los elementos como si fueran strings (alfabéticamente).
    //    La función de comparación (a, b) => a - b es el truco para ordenar números ascendentemente.
    arregloCopia.sort((a, b) => a - b);

    // 4. **Devolver el arreglo ya ordenado ascendentemente:**
    return arregloCopia;
}

// --- Ejemplos de uso (para que veas los resultados en la consola) ---

const numerosDesordenados1 = [5, 2, 8, 1, 9, 3, 7, 4, 6];
console.log("Arreglo original 1:", numerosDesordenados1);
console.log("Arreglo ordenado 1 (ascendente):", ordenarNumerosAscendentemente(numerosDesordenados1)); // Debería ser: [1, 2, 3, 4, 5, 6, 7, 8, 9]

const numerosDesordenados2 = [100, 10, 50, 5, 1, 0, 99];
console.log("Arreglo original 2:", numerosDesordenados2);
console.log("Arreglo ordenado 2 (ascendente):", ordenarNumerosAscendentemente(numerosDesordenados2)); // Debería ser: [0, 1, 5, 10, 50, 99, 100]

const numerosConNegativos = [-5, 0, 3, -10, 1];
console.log("Arreglo original con negativos:", numerosConNegativos);
console.log("Arreglo ordenado con negativos:", ordenarNumerosAscendentemente(numerosConNegativos)); // Debería ser: [-10, -5, 0, 1, 3]

const arregloVacio = [];
console.log("Arreglo vacío:", ordenarNumerosAscendentemente(arregloVacio)); // Debería ser: []

const noEsUnArreglo = "esto no es un array";
console.log("Entrada no es un arreglo:", ordenarNumerosAscendentemente(noEsUnArreglo)); // Debería dar advertencia y []