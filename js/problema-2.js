/**
 * Evalúa si un postulante cumple con los requisitos para el Subsidio de Arriendo de Vivienda.
 *
 * @param {number} edad - Edad del postulante.
 * @param {boolean} tieneCedulaVigente - True si tiene cédula vigente, false si no.
 * @param {number} ahorroUF - Ahorro en UF en cuenta de vivienda.
 * @param {number} porcentajeVulnerabilidadRSH - Porcentaje de vulnerabilidad según RSH (ej. 60 para 60%).
 * @returns {object} Un objeto con un booleano 'cumple' y un 'mensaje' explicativo.
 */
function verificarSubsidioArriendo(edad, tieneCedulaVigente, ahorroUF, porcentajeVulnerabilidadRSH) {
    // Definimos los requisitos mínimos en variables para claridad y fácil ajuste
    const EDAD_MINIMA = 18;
    const AHORRO_MINIMO_UF = 4;
    const MAX_VULNERABILIDAD_RSH = 70; // Hasta el 70% más vulnerable

    // 1. Requisito de Edad
    if (edad < EDAD_MINIMA) {
        return { cumple: false, mensaje: `No cumple: Debe ser mayor de ${EDAD_MINIMA} años. (Edad actual: ${edad})` };
    }

    // 2. Requisito de Cédula de Identidad
    if (!tieneCedulaVigente) { // ! significa "NO". Si NO tieneCedulaVigente.
        return { cumple: false, mensaje: "No cumple: Debe contar con cédula de identidad vigente." };
    }

    // 3. Requisito de Ahorro Mínimo
    if (ahorroUF < AHORRO_MINIMO_UF) {
        return { cumple: false, mensaje: `No cumple: Debe acreditar un ahorro mínimo de ${AHORRO_MINIMO_UF} UF. (Ahorro actual: ${ahorroUF} UF)` };
    }

    // 4. Requisito de Pertenencia al Segmento Vulnerable (RSH)
    // El porcentaje debe ser MENOR O IGUAL al umbral para calificar (hasta el 70% significa 70 o menos).
    if (porcentajeVulnerabilidadRSH > MAX_VULNERABILIDAD_RSH) {
        return { cumple: false, mensaje: `No cumple: Su porcentaje de vulnerabilidad en el RSH (${porcentajeVulnerabilidadRSH}%) excede el 70% permitido.` };
    }

    // Si llega hasta aquí, significa que pasó todas las condiciones y cumple.
    return { cumple: true, mensaje: "¡Felicidades! Cumple con todos los requisitos para postular al subsidio." };
}

// --- Ejemplos de uso y pruebas ---

console.log("\n--- Problema 2: Verificación de Subsidio de Arriendo ---");

// Caso 1: Postulante que CUMPLE todos los requisitos
let postulante1 = verificarSubsidioArriendo(25, true, 5, 60);
console.log("Postulante 1 (Cumple):", postulante1);
// Salida esperada: { cumple: true, mensaje: "¡Felicidades! Cumple con todos los requisitos para postular al subsidio." }

// Caso 2: Postulante que NO CUMPLE por edad
let postulante2 = verificarSubsidioArriendo(17, true, 10, 50);
console.log("Postulante 2 (No cumple por edad):", postulante2);
// Salida esperada: { cumple: false, mensaje: "No cumple: Debe ser mayor de 18 años. (Edad actual: 17)" }

// Caso 3: Postulante que NO CUMPLE por cédula
let postulante3 = verificarSubsidioArriendo(30, false, 8, 45);
console.log("Postulante 3 (No cumple por cédula):", postulante3);
// Salida esperada: { cumple: false, mensaje: "No cumple: Debe contar con cédula de identidad vigente." }
 
// Caso 4: Postulante que NO CUMPLE por ahorro
let postulante4 = verificarSubsidioArriendo(22, true, 3, 65);
console.log("Postulante 4 (No cumple por ahorro):", postulante4);
// Salida esperada: { cumple: false, mensaje: "No cumple: Debe acreditar un ahorro mínimo de 4 UF. (Ahorro actual: 3 UF)" }

// Caso 5: Postulante que NO CUMPLE por RSH
let postulante5 = verificarSubsidioArriendo(40, true, 20, 75);
console.log("Postulante 5 (No cumple por RSH):", postulante5);
// Salida esperada: { cumple: false, mensaje: "No cumple: Su porcentaje de vulnerabilidad en el RSH (75%) excede el 70% permitido." }

// Caso 6: Postulante que cumple con el límite de RSH
let postulante6 = verificarSubsidioArriendo(35, true, 7, 70);
console.log("Postulante 6 (Cumple en el límite RSH):", postulante6);
// Salida esperada: { cumple: true, mensaje: "¡Felicidades! Cumple con todos los requisitos para postular al subsidio." }