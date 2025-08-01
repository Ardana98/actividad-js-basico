function contarRegresivamente(n) {
    // 1. Validación: El número debe ser entero, mayor que 0 y menor que 100.
    if (!Number.isInteger(n) || n < 1 || n >= 100) {
        console.warn(`El número ${n} es inválido. Por favor, ingrese un entero entre 1 y 99.`);
        return; // La función se detiene si la validación falla.
    }

    // 2. Bucle 'for' para la cuenta regresiva
    // El contador 'i' empieza en n, continua mientras 'i' sea mayor o igual a 1. Disminuyendo 'i' en 1 , en cada iteración.
    for (let i = n; i >= 1; i--) {
        // 3. Imprime el número actual en la consola.
        console.log(i);
    }
}

// --- Ejemplos de uso ---
console.log("=====================================");
console.log("     PROBLEMA 3: CUENTA REGRESIVA    ");
console.log("=====================================");
console.log("Cuenta regresiva desde 5:");
contarRegresivamente(5); // Imprime 5, 4, 3, 2, 1

console.log("\nCuenta regresiva desde 10:");
contarRegresivamente(10); // Imprime 10, 9, 8, ..., 1

console.log("\nEjemplos con validación:");// Deberían mostrar el mensaje de error
contarRegresivamente(101);  
contarRegresivamente(0);    
contarRegresivamente(5.5);  