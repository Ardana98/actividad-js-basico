function sumarPares(n) {
   
    if (typeof n !== 'number' || n <= 10 || n >= 1000 || !Number.isInteger(n)) {
        console.warn(`El número ${n} es inválido. Por favor ingrese un entero mayor que 10 y menor que 1000.`);
        return 0; 
    }

    let sumatoriaTotal = 0;

    
    for (let i = 1; i <= n; i++) {
        // En cada iteración, verificamos si el número es par
        if (i % 2 === 0) {
            // Si es par, lo sumamos al total
            sumatoriaTotal += i;
        }
    }

    return sumatoriaTotal;
}

// --- Ejemplos de uso ---
console.log("=====================================");
console.log("  PROBLEMA 4: SUMATORIA DE PARES     ");
console.log("=====================================");
console.log("Sumatoria de pares hasta 20:", sumarPares(20)); // (2+4+6+8+10+12+14+16+18+20) = 110
console.log("Sumatoria de pares hasta 50:", sumarPares(50)); // Debería ser 650
console.log("Sumatoria de pares hasta 100:", sumarPares(100)); // Debería ser 2550

// --- Ejemplos con validación ---
console.log("\nEjemplos con validación:");
console.log("Con n = 10:", sumarPares(10)); // Inválido (debe ser mayor que 10)
console.log("Con n = 1000:", sumarPares(1000)); // Inválido (debe ser menor que 1000)
console.log("Con n = 50.5:", sumarPares(50.5)); // Inválido