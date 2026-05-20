// Función principal que se ejecuta al llamar a calcular() (por ejemplo, desde un botón)
function calcular() {
    // Obtiene los valores de los inputs del HTML, los convierte a número y los guarda
    const numero1 = Number(document.getElementById("numero1").value);
    const numero2 = Number(document.getElementById("numero2").value);
    
    // Calcula la suma y el producto de los dos números
    const suma = numero1 + numero2;
    const producto = numero1 * numero2;
    
    // Declara una variable para almacenar el resultado de la comparación
    let mayor;

    // Determina cuál de los dos números es mayor o si son iguales
    if (numero1 > numero2) {
        mayor = numero1;
    } else if (numero2 > numero1) {
        mayor = numero2;
    } else {
        mayor = "Los números son iguales";
    }

    // Muestra los resultados actualizando el texto de los elementos HTML correspondientes
    document.getElementById("suma").textContent = suma;
    document.getElementById("producto").textContent = producto;
    document.getElementById("mayor").textContent = mayor;
}