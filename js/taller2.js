// TALLER 2: Clasificar una nota (función con nombre: clasificarNota).

let formulario = document.getElementById("formTaller2");
let resultado = document.getElementById("resultado");

formulario.addEventListener("submit", clasificarNota);

function clasificarNota(event) {
    event.preventDefault();

    let texto = document.getElementById("nota").value.trim();

    // Validamos que no esté vacío.
    if (texto === "") {
        resultado.className = "mensaje error";
        resultado.textContent = "Escribe la nota.";
        return;
    }

    let nota = Number(texto);

    // Validamos que esté entre 0 y 5.
    if (isNaN(nota) || nota < 0 || nota > 5) {
        resultado.className = "mensaje error";
        resultado.textContent = "La nota debe estar entre 0.0 y 5.0.";
        return;
    }

    // Clasificamos según la tabla.
    let desempeno;
    let estado;

    if (nota >= 4.5) {
        desempeno = "Excelente";
        estado = "Aprobado";
    } else if (nota >= 4.0) {
        desempeno = "Bueno";
        estado = "Aprobado";
    } else if (nota >= 3.0) {
        desempeno = "Aceptable";
        estado = "Aprobado";
    } else {
        desempeno = "Insuficiente";
        estado = "No aprobado";
    }

    resultado.className = "mensaje exito";
    resultado.textContent = `Nota ${texto}: ${desempeno}. ${estado}.`;
}

formulario.addEventListener("reset", function () {
    resultado.textContent = "";
    resultado.className = "mensaje";
});
