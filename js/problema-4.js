console.log("\n");
console.log("=====================================");
console.log("         PROBLEMA 4: BUSCAR ELEMENTO ");
console.log("=====================================");

function buscarNumero(cienNumeros, n) {
    // 1. **Validaciones iniciales del arreglo 'cienNumeros':**
    //    Verificamos que sea un arreglo, que no esté vacío y que su largo no exceda 100.
    if (!Array.isArray(cienNumeros) || cienNumeros.length === 0 || cienNumeros.length > 100) {
        console.warn("Advertencia: 'buscarNumero' requiere un arreglo de números con un largo entre 1 y 100.");
        return false; // Se indica que la búsqueda no pudo realizarse con éxito debido a una entrada inválida.
    }

    // 2. **Validación del elemento a buscar 'n':**
    if (typeof n !== 'number') {
        console.warn(`Advertencia: El elemento a buscar '${n}' debe ser un número.`);
        return false; // Si lo que buscamos no es un número, no lo encontraremos en un arreglo de números.
    }

    // 3. **Recorrer el arreglo usando un bucle 'for...of':**
    //    'numero' tomará el valor de cada elemento del arreglo en cada iteración.
    for (const numero of cienNumeros) {
        // 4. **Comparar el número actual del arreglo con el número que estamos buscando:**
        if (numero === n) {
            // 5. **Si se encuentra el elemento:**
            return true; // Acá:  'return' no solo especifica el valor a devolver,sino que también detiene la ejecución del bucle y de la función en este punto.
        }
    }

    // 6. **Si el bucle termina y el número no se encontró:**
    //    Esto significa que hemos revisado todos los elementos del arreglo,
    //    y la condición 'numero === n' nunca fue verdadera.
    //    Por lo tanto, el número no está en el arreglo, y devolvemos 'false'.
    return false;
}

// --- Ejemplos de uso---

const miArregloDeNumeros = [10, 25, 30, 45, 50, 65, 70, 85, 90, 100];
const arregloGrande = Array.from({ length: 150 }, (_, i) => i + 1); // Crea un arreglo de 1 a 150

console.log("Buscar 45 en miArregloDeNumeros:", buscarNumero(miArregloDeNumeros, 45)); // Debería ser: true
console.log("Buscar 99 en miArregloDeNumeros:", buscarNumero(miArregloDeNumeros, 99)); // Debería ser: false
console.log("Buscar 10 en miArregloDeNumeros:", buscarNumero(miArregloDeNumeros, 10)); // Debería ser: true
console.log("Buscar 100 en miArregloDeNumeros:", buscarNumero(miArregloDeNumeros, 100)); // Debería ser: true

console.log("Buscar 'texto' en miArregloDeNumeros:", buscarNumero(miArregloDeNumeros, 'texto')); // Debería dar advertencia y false
console.log("Buscar 50 en un arreglo vacío:", buscarNumero([], 50)); // Debería dar advertencia y false
console.log("Buscar 50 en un arreglo demasiado grande:", buscarNumero(arregloGrande, 50)); // Debería dar advertencia y false