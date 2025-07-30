
console.log("=====================================");
console.log("         PROBLEMA 1: ARREGLO DOBLE   ");
console.log("=====================================");

function crearArregloDoble(n) {
    // 1. Declara el arreglo a llenar 
    let dobleDeN = [];

    // 2. Verificar si n es un número válido y mayor que 0
    // Si n es 0 o negativo, o no es un número, devolvemos un arreglo vacío
    if (typeof n !== 'number' || n <= 0) {
        console.warn("La función crearArregloDoble requiere un número positivo para 'n'.");
        return dobleDeN;
    }

    // 3. El problema especifica que el primer elemento del arreglo es 1
    dobleDeN.push(1); 

    // 4. Usamos un bucle para llenar el resto del arreglo (debe ejecutarse (n - 1) veces, porque ya se añadió el primer elemento).
    for (let i = 1; i < n; i++) {
        // dobleDeN.length - 1 nos da el índice del último elemento
        let ultimoNumero = dobleDeN[dobleDeN.length - 1];

        // Calculamos el doble de ese número
        let siguienteNumero = ultimoNumero * 2;

        // Añadimos el nuevo número al final del arreglo
        dobleDeN.push(siguienteNumero);
    }

    // 5. Devolvemos el arreglo completo
    return dobleDeN;
}

// --- Ejemplos de uso ---

console.log("Arreglo para n = 1:", crearArregloDoble(1)); // Debería ser: [1]
console.log("Arreglo para n = 5:", crearArregloDoble(5)); // Debería ser: [1, 2, 4, 8, 16]
console.log("Arreglo para n = 10:", crearArregloDoble(10)); // Debería ser: [1, 2, 4, 8, 16, 32, 64, 128, 256, 512]
console.log("Arreglo para n = 0:", crearArregloDoble(0));   // Debería ser: [] (con una advertencia)
console.log("Arreglo para n = -3:", crearArregloDoble(-3)); // Debería ser: [] (con una advertencia)
console.log("Arreglo para n = 'abc':", crearArregloDoble('abc')); // Debería ser: [] (con una advertencia)