/**
 * Verifica si un número ingresado tiene "opciones de ganar" según las reglas del juego de azar.
 *
 * @param {number} numero - El número a verificar. Se asume que es un número entero.
 * @returns {string} El mensaje indicando si el número tiene opciones de ganar o no es favorable.
 */
function verificarNumeroGanador(numero) {
    // Primero, validamos que el número esté dentro del rango general del juego (mayor a 1 y <= 100).
    // Si no está en este rango, automáticamente no es favorable para el juego.
    if (numero <= 1 || numero > 100) {
        return "El número ingresado no es favorable (fuera del rango del juego).";
    }

    // Definimos las condiciones para "opciones de ganar"
    // Condición 1: El número está entre 5 y 15 (excluyendo 5 y 15)
    const esRangoFavorable = (numero > 5 && numero < 15);

    // Condición 2: El número es 70 o es 55
    const esNumeroEspecificoFavorable = (numero === 70 || numero === 55);

    // Si cumple la Condición 1 O la Condición 2, tiene opciones de ganar.
    if (esRangoFavorable || esNumeroEspecificoFavorable) {
        return "El número ingresado tiene opciones de ganar";
    } else {
        // Si no cumple ninguna de las condiciones anteriores, no es favorable.
        return "El número ingresado no es favorable";
    }
}

// --- Ejemplos de Uso y Pruebas ---
console.log("--- Problema 1: Verificación de Números Ganadores ---");

// Casos que DEBERÍAN TENER opciones de ganar
console.log(`Número 6: "${verificarNumeroGanador(6)}"`);    // Esperado: "El número ingresado tiene opciones de ganar"
console.log(`Número 10: "${verificarNumeroGanador(10)}"`);  // Esperado: "El número ingresado tiene opciones de ganar"
console.log(`Número 14: "${verificarNumeroGanador(14)}"`);  // Esperado: "El número ingresado tiene opciones de ganar"
console.log(`Número 55: "${verificarNumeroGanador(55)}"`);  // Esperado: "El número ingresado tiene opciones de ganar"
console.log(`Número 70: "${verificarNumeroGanador(70)}"`);  // Esperado: "El número ingresado tiene opciones de ganar"

// Casos que NO DEBERÍAN SER FAVORABLES (dentro del rango del juego)
console.log(`Número 2: "${verificarNumeroGanador(2)}"`);    // Esperado: "El número ingresado no es favorable" (no > 5 ni 55/70)
console.log(`Número 5: "${verificarNumeroGanador(5)}"`);    // Esperado: "El número ingresado no es favorable" (no > 5)
console.log(`Número 15: "${verificarNumeroGanador(15)}"`);  // Esperado: "El número ingresado no es favorable" (no < 15)
console.log(`Número 30: "${verificarNumeroGanador(30)}"`);  // Esperado: "El número ingresado no es favorable"
console.log(`Número 99: "${verificarNumeroGanador(99)}"`);  // Esperado: "El número ingresado no es favorable"
console.log(`Número 100: "${verificarNumeroGanador(100)}"`);// Esperado: "El número ingresado no es favorable"

// Casos que NO DEBERÍAN SER FAVORABLES (fuera del rango del juego)
console.log(`Número 1: "${verificarNumeroGanador(1)}"`);    // Esperado: "El número ingresado no es favorable (fuera del rango del juego)."
console.log(`Número 0: "${verificarNumeroGanador(0)}"`);    // Esperado: "El número ingresado no es favorable (fuera del rango del juego)."
console.log(`Número -5: "${verificarNumeroGanador(-5)}"`);  // Esperado: "El número ingresado no es favorable (fuera del rango del juego)."
console.log(`Número 101: "${verificarNumeroGanador(101)}"`);// Esperado: "El número ingresado no es favorable (fuera del rango del juego)."
