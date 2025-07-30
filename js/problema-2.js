console.log("\n"); // Añade una línea vacía para más espacio
console.log("=====================================");
console.log("         PROBLEMA 2: MAYOR NÚMERO    ");
console.log("=====================================");

function obtenerNumeroMayor(arregloDeNumeros) {
    // 1. **Validación inicial (buenas prácticas):**
    //    Asegurarse de que lo que recibimos es realmente un array y que no está vacío.
    //    Y también verificar que tenga al menos 10 elementos, como pide el problema.
    if (!Array.isArray(arregloDeNumeros) || arregloDeNumeros.length === 0) {
        console.warn("La función 'obtenerNumeroMayor' requiere un arreglo de números no vacío.");
        return undefined; // podría retornar null, o lanzar un error, según el caso.
    }

    // El problema especifica un arreglo de largo 10, así que validar eso:
    if (arregloDeNumeros.length !== 10) {
        console.warn("Advertencia: El arreglo proporcionado no tiene exactamente 10 elementos.");
        
        
    }
    // 2. **Inicializar la variable para el número más grande:**
    //    Asumimos que el primer elemento del arreglo es el mayor hasta ahora.
    //    Esto es seguro si ya validé que el arreglo no está vacío.
    let mayorNumeroEncontrado = arregloDeNumeros[0];

    // 3. **Recorrer el resto del arreglo usando un bucle 'for':**
    //    Inicia desde el segundo elemento (índice 1), porque el primero ya se ha comparado.
    for (let i = 1; i < arregloDeNumeros.length; i++) {
        
        // 4. **Comparar el número actual con el mayor número encontrado hasta ahora:**
        if (arregloDeNumeros[i] > mayorNumeroEncontrado) {
            // Si el número actual es mayor, actualizamos nuestra variable
            mayorNumeroEncontrado = arregloDeNumeros[i];
        }
    }

    // 5. **Devolver el número más grande que encontramos después de revisar todo el arreglo:**
    return mayorNumeroEncontrado;
}

// --- Ejemplos de uso ---

// Ejemplo 1: Arreglo de 10 números desordenados
const misNumeros1 = [3, 1, 9, 2, 5, 8, 4, 7, 6, 0];
console.log("El mayor número en", misNumeros1, "es:", obtenerNumeroMayor(misNumeros1)); // Debería ser 9

// Ejemplo 2: Arreglo con números negativos
const misNumeros2 = [-5, -1, -10, -3, -7, -2, -8, -4, -6, -9];
console.log("El mayor número en", misNumeros2, "es:", obtenerNumeroMayor(misNumeros2)); // Debería ser -1

// Ejemplo 3: Arreglo con el mayor número al principio
const misNumeros3 = [100, 20, 50, 80, 10, 30, 70, 40, 90, 60];
console.log("El mayor número en", misNumeros3, "es:", obtenerNumeroMayor(misNumeros3)); // Debería ser 100

// Ejemplo 4: Arreglo con todos los números iguales
const misNumeros4 = [7, 7, 7, 7, 7, 7, 7, 7, 7, 7];
console.log("El mayor número en", misNumeros4, "es:", obtenerNumeroMayor(misNumeros4)); // Debería ser 7

// Ejemplo 5: Caso con un arreglo vacío (para probar la validación)
const misNumerosVacios = [];
console.log("El mayor número en", misNumerosVacios, "es:", obtenerNumeroMayor(misNumerosVacios)); // Debería dar un 'undefined' y una advertencia

// Ejemplo 6: Caso con un arreglo de longitud diferente a 10
const misNumerosCortos = [1, 2, 3];
console.log("El mayor número en", misNumerosCortos, "es:", obtenerNumeroMayor(misNumerosCortos)); // Debería dar el mayor (3) y una advertencia