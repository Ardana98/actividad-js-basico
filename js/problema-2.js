function esPrimo(n) {
    // Validación inicial para casos especiales
    if (n <= 1) {
        return `El número ${n} no es primo.`;
    }

    // El bucle busca un divisor entre 2 y n-1
    // Si encuentra uno, el número no es primo
    for (let i = 2; i < n; i++) {
        if (n % i === 0) {
            
            return `El número ${n} no es primo.`;
        }
    }

    // Si el bucle termina sin encontrar ningún divisor,
    // significa que el número es primo
    return `El número ${n} es primo.`;
}

// --- Ejemplos de uso ---
console.log("=====================================");
console.log("     PROBLEMA 2: NÚMERO PRIMO        ");
console.log("=====================================");
console.log(esPrimo(7));  // Debería ser primo
console.log(esPrimo(9));  // Debería ser no primo (es divisible por 3)
console.log(esPrimo(23)); // Debería ser primo
console.log(esPrimo(1));  // Validación: no es primo
console.log(esPrimo(0));  // Validación: no es primo
console.log(esPrimo(-5)); // Validación: no es primo
console.log(esPrimo(13)); // Debería ser primo
console.log(esPrimo(49)); // Debería ser no primo (es divisible por 7)