
function anioBisiesto(anio) {
    // --- 1. Validación inicial: número, no NaN, y mayor o igual a cero. ---
    // Acá uso '||' (OR) para que si CUALQUIERA de estas condiciones es verdadera, devuelva el error.
    if (typeof anio !== 'number' || isNaN(anio) || anio < 0) {
        // Creo que es mejor devolver un valor (como un string de error) en lugar de solo console.log
        // para que la función sea más útil y su resultado pueda ser usado por otras partes del código.
        return 'Error: Ingrese un valor numérico mayor o igual a cero.';
    }

    // --- 2. Lógica del año bisiesto ---

    // Regla 1: (divisible entre 4 Y no divisible entre 100)
    const esDivisiblePor4 = anio % 4 === 0;
    const noEsDivisiblePor100 = anio % 100 !== 0;

    // Regla 2: O si es divisible entre 400
    const esDivisiblePor400 = anio % 400 === 0;

    // Combinamos las reglas con los operadores lógicos && (AND) y || (OR)
    // interesting :Hay que usar paréntesis para agrupar la primera regla (AND) antes de aplicar el OR general.
    if ((esDivisiblePor4 && noEsDivisiblePor100) || esDivisiblePor400) {
        // Devolvemos el mensaje de éxito
        return '¡Es año bisiesto!';
    } else {
        // Devolvemos el mensaje de año común
        return 'Es un año común.';
    }
}

// --- Ejemplos de uso y pruebas ---
console.log("--- Problema 2: Verificación de Año Bisiesto ---");

// Casos de validación (deben dar error)
console.log(`Año "dosmil": "${anioBisiesto("dosmil")}"`); // Error: Ingrese un valor numérico mayor o igual a cero.
console.log(`Año NaN: "${anioBisiesto(NaN)}"`);           // Error: Ingrese un valor numérico mayor o igual a cero.
console.log(`Año null: "${anioBisiesto(null)}"`);         // Error: Ingrese un valor numérico mayor o igual a cero.
console.log(`Año -100: "${anioBisiesto(-100)}"`);         // Error: Ingrese un valor numérico mayor o igual a cero.

// Casos que SÍ son bisiestos
console.log(`Año 2000: "${anioBisiesto(2000)}"`); // Esperado: ¡Es año bisiesto! (divisible por 400)
console.log(`Año 2004: "${anioBisiesto(2004)}"`); // Esperado: ¡Es año bisiesto! (divisible por 4 y no por 100)
console.log(`Año 2024: "${anioBisiesto(2024)}"`); // Esperado: ¡Es año bisiesto!

// Casos que NO son bisiestos
console.log(`Año 1900: "${anioBisiesto(1900)}"`); // Esperado: Es un año común. (divisible por 100, no por 400)
console.log(`Año 2023: "${anioBisiesto(2023)}"`); // Esperado: Es un año común. (no divisible por 4)
console.log(`Año 2100: "${anioBisiesto(2100)}"`); // Esperado: Es un año común. (divisible por 100, no por 400)