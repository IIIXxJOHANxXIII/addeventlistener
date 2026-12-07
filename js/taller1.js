// TALLER 1: Par o impar (función anónima).

// 1. Seleccionamos el formulario y el párrafo de resultados.
let formulario = document.getElementById("formTaller1");
let resultado = document.getElementById("resultado");

// 2. Escuchamos el envío del formulario.
formulario.addEventListener("submit", function (event) {

    // Evitamos que la página se recargue.
    event.preventDefault();

    // 3. Obtenemos el valor escrito (como texto) y le quitamos los espacios.
    let texto = document.getElementById("numero").value.trim();

    // 4. Validamos. Si algo está mal, mostramos el error y salimos con return.
    if (texto === "") {
        resultado.className = "mensaje error";
        resultado.textContent = "Escribe un número.";
        return;
    }

    let numero = Number(texto);

    if (!Number.isInteger(numero)) {
        resultado.className = "mensaje error";
        resultado.textContent = "Escribe un número entero.";
        return;
    }

    // 5. Todo está bien: si el residuo de dividir entre 2 es 0, es par.
    resultado.className = "mensaje exito";
    if (numero % 2 === 0) {
        resultado.textContent = `El número ${numero} es par.`;
    } else {
        resultado.textContent = `El número ${numero} es impar.`;
    }
});

// Al presionar "Limpiar" también borramos el mensaje.
formulario.addEventListener("reset", function () {
    resultado.textContent = "";
    resultado.className = "mensaje";
});
