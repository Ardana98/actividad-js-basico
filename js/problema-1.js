function sumarEnteros(n) {
    // 1. Validaciones : Verificar que 'n' sea un número, entero, menor que 100 y mayor que 0.
    if (typeof n !== 'number' || n < 1 || n >= 100 || !Number.isInteger(n)) {
        console.warn("Advertencia: La función necesita un número entero entre 1 y 99.");
        return 0; // Devuelvo 0 si la entrada no es válida
    }

    // 2. Variables de la lógica
    let sumatoriaTotal = 0;

    // 3. Bucle 'for' para calcular la sumatoria
    //    - El contador 'i' empieza en 1.
    //    - El bucle continúa mientras 'i' sea menor o igual a 'n'.
    //    - 'i' se incrementa en 1 en cada iteración.
    for (let i = 1; i <= n; i++) {
        sumatoriaTotal += i;
    }

    // 4. Retorno del resultado
    return sumatoriaTotal;
}

// --- Ejemplos de uso ---
console.log("=====================================");
console.log("       PROBLEMA 1: SUMATORIA         ");
console.log("=====================================");
console.log("La sumatoria de 1 a 5 es:", sumarEnteros(5));      // Debería ser 15
console.log("La sumatoria de 1 a 10 es:", sumarEnteros(10));    // Debería ser 55
console.log("La sumatoria de 1 a 99 es:", sumarEnteros(99));    // Debería ser 4950

// --- Ejemplos con validación ---
console.log("\nEjemplos con validación:");
console.log("Con n = 0:", sumarEnteros(0));                    // Debería dar advertencia y 0
console.log("Con n = 100:", sumarEnteros(100));                  // Debería dar advertencia y 0
console.log("Con n = 4.5:", sumarEnteros(4.5));                  // Debería dar advertencia y 0
console.log("Con n = 'texto':", sumarEnteros('texto'));       // Debería dar advertencia y 0