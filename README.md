# Solución: Gestión de Reservas en un Cine
Este proyecto contiene la solución para la actividad ABP6 "Gestión de Reservas en un Cine", enfocada en el uso de objetos en JavaScript para modelar y gestionar un sistema de reservas de asientos. El objetivo es aplicar conceptos básicos de objetos y funciones para resolver un problema de la vida real.

## 📝 Descripción de la Actividad
Un cine local busca mejorar su sistema de reservas utilizando JavaScript para gestionar de manera eficiente los asientos disponibles y reservados.

### Requerimientos Funcionales**

**Objeto Cine:** Se utiliza un objeto Cine con propiedades como nombre, salas y capacidadPorSala.

**Objeto Sala:** Se utiliza un objeto Sala (creado como un literal) que contiene un identificador, una lista de asientosDisponibles y una lista de asientosReservados.

**Funcionalidad:** Se han implementado funciones separadas que actúan sobre los objetos, cumpliendo el rol de métodos para:

Reservar un asiento (reservarAsiento).

Cancelar una reserva (cancelarReserva).

Mostrar los asientos disponibles (mostrarDisponibles).

Simulación: El programa simula el flujo de reservas, cancelaciones y manejo de errores con datos de prueba.

## 📂 Estructura del Repositorio
El código de la solución se encuentra en el siguiente archivo:

js/main.js: Contiene la definición de los objetos, las funciones de gestión y la simulación de pruebas.

El archivo index.html está enlazado a main.js para facilitar la ejecución directa en el navegador.


## 🚀 Cómo Ejecutar y Probar el Código
Puedes revisar y probar estas soluciones directamente desde la consola de tu navegador o usando Node.js.

**1. Usando un Archivo HTML (para Revisión Rápida)**

Esta es la forma más directa de ver los resultados de la actividad sin necesidad de instalaciones adicionales.

1.  Abre el archivo `index.html` directamente en tu navegador web preferido (doble clic o arrástralo a la ventana del navegador).
2.  Una vez que la página cargue, abre las **Herramientas de Desarrollador** de tu navegador:
    * Windows/Linux: Presiona `F12` o `Ctrl + Shift + I`.
    * Mac: Presiona `Cmd + Opt + I`.
3.  Dirígete a la pestaña "**Console**" (Consola). Aquí verás la salida detallada del problema, incluyendo todos los ejemplos de uso y pruebas definidos para la gestión de reservas.

**2. Con Node.js (Para Ejecución Directa de Scripts)**

Si prefieres ejecutar el Script directamente desde tu terminal y tienes Node.js instalado:

1.  Abre tu terminal o línea de comandos.
2.  Navega hasta la carpeta principal de tu proyecto. Por ejemplo:
    ```bash
    cd [ruta_a_tu_carpeta]/Actividad.js-basico
    ```
3.  Ejecuta main.js usando el comando `node` y la ruta al archivo JavaScript:
    ```bash
    node js/main.js
    ```

Los resultados de los `console.log()` de cada script se mostrarán directamente en la terminal.

