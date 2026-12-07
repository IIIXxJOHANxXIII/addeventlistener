// TALLER 5: Calculadora con selector (función con nombre: calcular, usa switch).

let formulario = document.getElementById("formTaller5");
let resultado = document.getElementById("resultado");

formulario.addEventListener("submit", calcular);

function mostrarError(mensaje) {
    resultado.className = "mensaje error";
    resultado.textContent = mensaje;
}

function calcular(event) {
    event.preventDefault();

    let textoPrimero = document.getElementById("primero").value.trim();
    let textoSegundo = document.getElementById("segundo").value.trim();
    let operacion = document.getElementById("operacion").value;

    // 1. Los dos números no pueden estar vacíos.
    if (textoPrimero === "" || textoSegundo === "") {
        mostrarError("Escribe los dos números.");
        return;
    }

    // 2. Hay que elegir una operación.
    if (operacion === "") {
        mostrarError("Selecciona una operación.");
        return;
    }

    let primero = Number(textoPrimero);
    let segundo = Number(textoSegundo);
    let texto;

    // 3. Elegimos qué hacer según la operación del selector.
    switch (operacion) {
        case "suma":
            texto = `${primero} + ${segundo} = ${primero + segundo}`;
            break;
        case "resta":
            texto = `${primero} − ${segundo} = ${primero - segundo}`;
            break;
        case "multiplicacion":
            texto = `${primero} × ${segundo} = ${primero * segundo}`;
            break;
        case "division":
            // La división entre cero no se puede hacer.
            if (segundo === 0) {
                mostrarError("No es posible dividir entre cero.");
                return;
            }
            texto = `${primero} ÷ ${segundo} = ${primero / segundo}`;
            break;
    }

    // 4. Mostramos el resultado completo.
    resultado.className = "mensaje exito";
    resultado.textContent = texto;
}

formulario.addEventListener("reset", function () {
    resultado.textContent = "";
    resultado.className = "mensaje";
});
