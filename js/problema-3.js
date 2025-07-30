console.log("\n");
console.log("=====================================");
console.log("         PROBLEMA 3: DÍA DE LA SEMANA");
console.log("=====================================");

function obtenerDia(n) {
    // Definimos el arreglo de los días de la semana.
    const diasSemana = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];

    // 1. **Validación del número de entrada 'n':**
    //    Verificamos si 'n' no es un número, o si está fuera del rango de 1 a 7.
    if (typeof n !== 'number' || n < 1 || n > 7) {
        console.warn(`Advertencia: El número proporcionado (${n}) para obtener el día no es válido. Debe ser un número entre 1 y 7.`);
        return undefined; // Devolvemos undefined para indicar que no se pudo obtener un día válido.
    }

    // 2. **Calcular el índice correcto:**
    //    Restamos 1 al número 'n' para convertirlo en un índice base 0.
    //    Ej: Si n es 1 (Lunes), index será 0. Si n es 7 (Domingo), index será 6.
    const indice = n - 1;

    // 3. **Obtener y devolver el día del arreglo usando el índice calculado:**
    //    Accedemos al elemento del arreglo 'diasSemana' en la posición 'indice'.
    return diasSemana[indice];
}

// --- Ejemplos de uso  ---

console.log("Día 1:", obtenerDia(1));  // Debería ser: lunes
console.log("Día 3:", obtenerDia(3));  // Debería ser: miércoles
console.log("Día 7:", obtenerDia(7));  // Debería ser: domingo
console.log("Día 0:", obtenerDia(0));  // Debería dar advertencia y undefined
console.log("Día 8:", obtenerDia(8));  // Debería dar advertencia y undefined
console.log("Día 'hola':", obtenerDia('hola')); // Debería dar advertencia y undefined
console.log("Día -2:", obtenerDia(-2)); // Debería dar advertencia y undefined