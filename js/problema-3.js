/**
 * Determina el estado de un set de tenis y quién lo ganó, dados los juegos de cada jugador.
 *
 * @param {number} juegosJugadorA - Número de juegos ganados por el jugador A.
 * @param {number} juegosJugadorB - Número de juegos ganados por el jugador B.
 * @returns {object} Un objeto que indica el estado del set y un mensaje explicativo.
 * Ej: { estado: "A ganó el set", mensaje: "El jugador A ganó el set 6-4." }
 * Ej: { estado: "Inválido", mensaje: "Resultado inválido: 8-6." }
 */
function analizarSetDeTenis(juegosJugadorA, juegosJugadorB) {
    // Validar que los juegos sean números enteros no negativos.
    if (typeof juegosJugadorA !== 'number' || isNaN(juegosJugadorA) || juegosJugadorA < 0 ||
        typeof juegosJugadorB !== 'number' || isNaN(juegosJugadorB) || juegosJugadorB < 0 ||
        !Number.isInteger(juegosJugadorA) || !Number.isInteger(juegosJugadorB)) {
        return { estado: "Inválido", mensaje: "Error: Los juegos deben ser números enteros no negativos." };
    }

    const diffJuegos = Math.abs(juegosJugadorA - juegosJugadorB); // Diferencia absoluta de juegos
    const maxJuegos = Math.max(juegosJugadorA, juegosJugadorB);   // Máximo de juegos ganados por un jugador

    // --- Reglas de Finalización y Ganador ---

    // Caso 1: Juego normal (uno de los jugadores llega a 6 y tiene 2 de ventaja)
    if (maxJuegos === 6 && diffJuegos >= 2) {
        if (juegosJugadorA > juegosJugadorB) {
            return { estado: "A ganó el set", mensaje: `El jugador A ganó el set ${juegosJugadorA}-${juegosJugadorB}.` };
        } else {
            return { estado: "B ganó el set", mensaje: `El jugador B ganó el set ${juegosJugadorA}-${juegosJugadorB}.` };
        }
    }

    // Caso 2: Empate a 5 juegos (el ganador es el primero que llega a 7)
    // Esto implica que si uno llega a 7, el otro debe tener 5.
    if (maxJuegos === 7 && diffJuegos === 2) {
        if (juegosJugadorA === 7 && juegosJugadorB === 5) {
            return { estado: "A ganó el set", mensaje: `El jugador A ganó el set 7-5.` };
        }
        if (juegosJugadorB === 7 && juegosJugadorA === 5) {
            return { estado: "B ganó el set", mensaje: `El jugador B ganó el set 5-7.` };
        }
    }

    // Caso 3: Empate a 6 juegos (Tie-break, resultado final 7-6)
    // Esto implica que si uno llega a 7, el otro debe tener 6.
    if (maxJuegos === 7 && diffJuegos === 1) { // Si la diferencia es 1, significa 7-6
        if (juegosJugadorA === 7 && juegosJugadorB === 6) {
            return { estado: "A ganó el set", mensaje: `El jugador A ganó el set 7-6.` };
        }
        if (juegosJugadorB === 7 && juegosJugadorA === 6) {
            return { estado: "B ganó el set", mensaje: `El jugador B ganó el set 6-7.` };
        }
    }

    // --- Casos de "Set Aún No Termina" ---
    // Si no se ha cumplido ninguna de las condiciones de victoria, pero el puntaje es posible.
    // Esto significa que nadie ha ganado todavía, pero el juego puede continuar.
    // Ej: 4-3, 5-5, 6-5.

    // Si ambos están por debajo de 6, y la diferencia no es masiva.
    if (juegosJugadorA <= 6 && juegosJugadorB <= 6) {
         // Si uno tiene 6, el otro debe tener 5 o 4.
         if (maxJuegos === 6 && diffJuegos === 1) { // Caso 6-5 o 5-6
            return { estado: "Set no terminado", mensaje: `El set aún no termina (${juegosJugadorA}-${juegosJugadorB}), falta un juego para definir el tie-break.` };
         }
         if (maxJuegos < 6 || (maxJuegos === 6 && diffJuegos <= 2)) { // Cualquier otro puntaje válido que no sea ganador aún (ej. 4-4, 5-5)
            return { estado: "Set no terminado", mensaje: `El set aún no termina (${juegosJugadorA}-${juegosJugadorB}).` };
         }
    }


    // --- Casos de "Resultado Inválido" ---
    // Si no se ganó el set y tampoco está en juego, debe ser inválido.
    // Esto cubre 8-6, 7-3 (no 2 de diferencia para 7), 6-3 (ya debió terminar en la primera regla), etc.
    // Básicamente, cualquier puntaje donde un jugador tiene muchos juegos pero no ganó con la diferencia requerida,
    // o donde un jugador tiene más de 7 juegos sin haber ganado ya.

    // Si algún jugador tiene más de 7 juegos
    if (juegosJugadorA > 7 || juegosJugadorB > 7) {
        return { estado: "Inválido", mensaje: `Resultado inválido: ${juegosJugadorA}-${juegosJugadorB}. Un jugador no puede tener más de 7 juegos sin que el set ya haya terminado.` };
    }

    // Si uno de los jugadores tiene 6 juegos y la diferencia es 1 (ej. 6-5),
    // pero no llegó a 7 (ya debería haberse capturado por "set no terminado" si no se llegó a 7).
    // Si uno tiene 6 y el otro menos de 5, ya es un resultado inválido porque debió haber terminado.
    if ((juegosJugadorA === 6 && juegosJugadorB < 5) || (juegosJugadorB === 6 && juegosJugadorA < 5)) {
        return { estado: "Inválido", mensaje: `Resultado inválido: ${juegosJugadorA}-${juegosJugadorB}. El set debió haber terminado.` };
    }


    // Un último return para cualquier combinación no capturada que implique un set no finalizado o inválido.
    // Si no cayó en ninguna de las reglas de victoria ni en los casos de "Set no terminado" válidos.
    return { estado: "Inválido", mensaje: `Resultado inválido o inusual: ${juegosJugadorA}-${juegosJugadorB}.` };
}

// --- Ejemplos de Uso y Pruebas ---
console.log("\n--- Problema 3: Análisis de Set de Tenis ---");

// A. CASOS DE VICTORIA PARA JUGADOR A
console.log("A. VICTORIAS JUGADOR A:");
console.log(`Set 6-4:`, analizarSetDeTenis(6, 4)); // A ganó (6, 4 de diff 2)
console.log(`Set 7-5:`, analizarSetDeTenis(7, 5)); // A ganó (7, 5 de diff 2)
console.log(`Set 7-6:`, analizarSetDeTenis(7, 6)); // A ganó (7, 6 por tie-break)
console.log(`Set 6-0:`, analizarSetDeTenis(6, 0)); // A ganó
console.log(`Set 6-1:`, analizarSetDeTenis(6, 1)); // A ganó
console.log(`Set 6-2:`, analizarSetDeTenis(6, 2)); // A ganó
console.log(`Set 6-3:`, analizarSetDeTenis(6, 3)); // A ganó

// B. CASOS DE VICTORIA PARA JUGADOR B
console.log("\nB. VICTORIAS JUGADOR B:");
console.log(`Set 4-6:`, analizarSetDeTenis(4, 6)); // B ganó
console.log(`Set 5-7:`, analizarSetDeTenis(5, 7)); // B ganó
console.log(`Set 6-7:`, analizarSetDeTenis(6, 7)); // B ganó
console.log(`Set 0-6:`, analizarSetDeTenis(0, 6)); // B ganó

// C. CASOS DE SET AÚN NO TERMINADO
console.log("\nC. SET AÚN NO TERMINADO:");
console.log(`Set 0-0:`, analizarSetDeTenis(0, 0));
console.log(`Set 3-2:`, analizarSetDeTenis(3, 2));
console.log(`Set 4-4:`, analizarSetDeTenis(4, 4));
console.log(`Set 5-5:`, analizarSetDeTenis(5, 5)); // Empate a 5
console.log(`Set 6-5:`, analizarSetDeTenis(6, 5)); // Uno tiene 6, el otro 5, falta un juego
console.log(`Set 5-6:`, analizarSetDeTenis(5, 6)); // Otro tiene 6, el otro 5, falta un juego

// D. CASOS DE RESULTADO INVÁLIDO
console.log("\nD. RESULTADOS INVÁLIDOS:");
// Errores de entrada
console.log(`Set "a"-3:`, analizarSetDeTenis("a", 3));   // Error: Los juegos deben ser números...
console.log(`Set 5-null:`, analizarSetDeTenis(5, null)); // Error: Los juegos deben ser números...
console.log(`Set -1-3:`, analizarSetDeTenis(-1, 3));     // Error: Los juegos deben ser números...
console.log(`Set 6.5-4:`, analizarSetDeTenis(6.5, 4));   // Error: Los juegos deben ser números enteros...

// Lógica inválida (ya debió terminar o no es posible)
console.log(`Set 8-6:`, analizarSetDeTenis(8, 6));   // Jugador A tiene más de 7 sin que el set haya terminado correctamente
console.log(`Set 7-3:`, analizarSetDeTenis(7, 3));   // No hay 2 de diferencia para 7 (solo 4 de diferencia)
console.log(`Set 6-3:`, analizarSetDeTenis(6, 3));   // A ya debería haber ganado 6-3
console.log(`Set 6-6:`, analizarSetDeTenis(6, 6));   // El set 6-6 siempre es 7-6
console.log(`Set 7-7:`, analizarSetDeTenis(7, 7));   // Si uno llega a 7, el otro debe tener 5 o 6. 7-7 es imposible.
console.log(`Set 5-0:`, analizarSetDeTenis(5, 0));   // No ha terminado aún
console.log(`Set 7-0:`, analizarSetDeTenis(7, 0));   // Debería haber terminado 6-0