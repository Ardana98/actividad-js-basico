
/**
 * Convierte un monto en dólares a pesos chilenos (CLP) usando un tipo de cambio fijo.
 *
 * @param {number} montoUSD - El monto en dólares a convertir. Puede incluir decimales (centavos).
 * @returns {number|string} El monto equivalente en pesos chilenos (redondeado),
 * o un mensaje de error si el monto de entrada no es válido.
 */
function convertirDolaresAClp(montoUSD) {
    // Defino el tipo de cambio en una variable para que sea fácil de actualizar ( convención Screaming snake case).
    const TIPO_CAMBIO_USD_CLP = 745;

    // --- Validación del Requerimiento: Solo recibir montos correctos (números) ---
    // isNaN() verifica si el valor NO es un número. Si no es un número, devolvemos un error.
    // typeof verifica que el valor sea de tipo 'number'. Esto ayuda a filtrar otros tipos como strings vacíos que isNAN() transformaría a núnmero.
    if (typeof montoUSD !== 'number' || isNaN(montoUSD)) {
        return "Error: Por favor, ingrese un monto numérico válido en dólares.";
    }

    // Aseguramos que el monto no sea negativo, ya que una cuenta corriente no suele tener monto negativo en este contexto.
    if (montoUSD < 0) {
        return "Error: El monto en dólares no puede ser negativo.";
    }

    // --- Lógica de la Conversión ---
    // Multiplicamos el monto en dólares por el tipo de cambio.
    let montoCLP = montoUSD * TIPO_CAMBIO_USD_CLP;

    // Redondeamos el resultado a un número entero, ya que los pesos chilenos no usan centavos.
    // Math.round() redondea al entero más cercano.
    return Math.round(montoCLP);
}

// --- Ejemplos de uso y pruebas ---

console.log("--- Problema 1: Convertidor de Moneda ---");

// Caso de éxito: Monto válido con centavos
let montoCliente1 = 500.75; // 500 dólares con 75 centavos
let resultado1 = convertirDolaresAClp(montoCliente1);
console.log(`$${montoCliente1} USD equivale a $${resultado1.toLocaleString('es-CL')} CLP`); // Resultado: $372.254 CLP (redondeado de 372253.75)

// Caso de éxito: Monto válido sin centavos
let montoCliente2 = 120;
let resultado2 = convertirDolaresAClp(montoCliente2);
console.log(`$${montoCliente2} USD equivale a $${resultado2.toLocaleString('es-CL')} CLP`); // Resultado: $89.400 CLP

// Caso de error: Entrada no numérica (texto)
let montoCliente3 = "cien";
let resultado3 = convertirDolaresAClp(montoCliente3);
console.log(`"${montoCliente3}" USD: ${resultado3}`); // Resultado: Error: Por favor, ingrese un monto numérico válido en dólares.

// Caso de error: Entrada no numérica (null)
let montoCliente4 = null;
let resultado4 = convertirDolaresAClp(montoCliente4);
console.log(`"${montoCliente4}" USD: ${resultado4}`); // Resultado: Error: Por favor, ingrese un monto numérico válido en dólares.

// Caso de error: Monto negativo
let montoCliente5 = -100;
let resultado5 = convertirDolaresAClp(montoCliente5);
console.log(`$${montoCliente5} USD: ${resultado5}`); // Resultado: Error: El monto en dólares no puede ser negativo.