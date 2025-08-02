// Definición del objeto Cine y sus salas
let sala1 = {
    identificador: 'Delfos',
    asientosDisponibles: Array.from({ length: 40 }, (_, i) => i + 1),
    asientosReservados: []
};

let sala2 = {
    identificador: 'Hesse',
    asientosDisponibles: Array.from({ length: 40 }, (_, i) => i + 1),
    asientosReservados: []
};

let cine = {
    nombre: 'Teatro Mágico',
    capacidadPorSala: 40,
    salas: {
        sala1: sala1,
        sala2: sala2
    }
};

// Funciones de gestión de reservas
function reservarAsiento(sala, asiento) {
    const indiceAsiento = sala.asientosDisponibles.indexOf(asiento);
    if (indiceAsiento !== -1) {
        sala.asientosDisponibles.splice(indiceAsiento, 1);
        sala.asientosReservados.push(asiento);
        console.log(`✅ Asiento ${asiento} de la sala ${sala.identificador} reservado.`);
        return true;
    } else {
        console.warn(`❌ El asiento ${asiento} de la sala ${sala.identificador} ya está reservado o no existe.`);
        return false;
    }
}

function cancelarReserva(sala, asiento) {
    const indiceAsiento = sala.asientosReservados.indexOf(asiento);
    if (indiceAsiento !== -1) {
        sala.asientosReservados.splice(indiceAsiento, 1);
        sala.asientosDisponibles.push(asiento);
        console.log(`✅ Reserva del asiento ${asiento} en la sala ${sala.identificador} cancelada.`);
        return true;
    } else {
        console.warn(`❌ El asiento ${asiento} de la sala ${sala.identificador} no estaba reservado.`);
        return false;
    }
}

function mostrarDisponibles(sala) {
    const cantidad = sala.asientosDisponibles.length;
    console.log(`\n---En la sala ${sala.identificador} hay ${cantidad} asientos disponibles.`);
   
}

//--- Simulación del flujo de reservas con datos de prueba ---
console.log('--- Sistema de Reservas de Cine ---');

// Estado inicial
mostrarDisponibles(cine.salas.sala1);
mostrarDisponibles(cine.salas.sala2);

// Casos de reserva exitosos
console.log('\n--- Realizando reservas ---');
reservarAsiento(cine.salas.sala1, 5);
reservarAsiento(cine.salas.sala1, 12);
reservarAsiento(cine.salas.sala2, 30);
reservarAsiento(cine.salas.sala2, 1);

// Casos de error (advertencias)
console.log('\n--- Probando casos de error ---');
reservarAsiento(cine.salas.sala1, 5);    // Intentar reservar un asiento ya ocupado en sala 1
reservarAsiento(cine.salas.sala2, 99);   // Intentar reservar un asiento que no existe en sala 2
cancelarReserva(cine.salas.sala1, 20); // Intentar cancelar un asiento que no está reservado en sala 1

// Casos de cancelación exitosos
console.log('\n--- Cancelando una reserva ---');
cancelarReserva(cine.salas.sala1, 12);

// Estado final
console.log('\n--- Estado Final de las Salas ---');
mostrarDisponibles(cine.salas.sala1);
mostrarDisponibles(cine.salas.sala2);

console.log(`\nAsientos reservados en la sala ${cine.salas.sala1.identificador}:`, cine.salas.sala1.asientosReservados);
console.log(`Asientos reservados en la sala ${cine.salas.sala2.identificador}:`, cine.salas.sala2.asientosReservados);