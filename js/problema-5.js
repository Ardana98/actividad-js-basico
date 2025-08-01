
function tablaDeMultiplicar(n) {
  // Validación: el número debe ser un entero positivo
  if (!Number.isInteger(n) || n <= 0) {
    console.warn(`El número ${n} es inválido. Por favor, ingrese un número entero mayor a 0.`);
    return; // Detenemos la ejecución de la función
  }

  for (let i = 1; i <= 12; i++) {
    let resultado = n * i;
    console.log(`${n} x ${i} = ${resultado}`);
  }
}
// --- Ejemplos de uso ---
console.log("=====================================");
console.log("   PROBLEMA 5: TABLA DE MULTIPLICAR  ");
console.log("=====================================");
tablaDeMultiplicar(5);
console.log("\n---");
tablaDeMultiplicar(8);