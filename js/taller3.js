// TALLER 3: El mayor de tres números (función anónima, sin Math.max).

let formulario = document.getElementById("formTaller3");
let resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    let textoA = document.getElementById("numeroA").value.trim();
    let textoB = document.getElementById("numeroB").value.trim();
    let textoC = document.getElementById("numeroC").value.trim();

    // Validamos que ninguno de los tres esté vacío.
    if (textoA === "" || textoB === "" || textoC === "") {
        resultado.className = "mensaje error";
        resultado.textContent = "Completa los tres números.";
        return;
    }

    let a = Number(textoA);
    let b = Number(textoB);
    let c = Number(textoC);

    resultado.className = "mensaje exito";

    if (a === b && b === c) {
        resultado.textContent = "Los tres números son iguales.";
    } else if (a >= b && a >= c) {
        resultado.textContent = `El número mayor es ${a}.`;
    } else if (b >= a && b >= c) {
        resultado.textContent = `El número mayor es ${b}.`;
    } else {
        resultado.textContent = `El número mayor es ${c}.`;
    }
});

formulario.addEventListener("reset", function () {
    resultado.textContent = "";
    resultado.className = "mensaje";
});
