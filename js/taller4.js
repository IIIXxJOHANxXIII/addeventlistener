// TALLER 4: Formulario de registro (función con nombre: validarRegistro).

let formulario = document.getElementById("formTaller4");
let resultado = document.getElementById("resultado");

formulario.addEventListener("submit", validarRegistro);

// Muestra un error y deja el mensaje con el estilo rojo.
function mostrarError(mensaje) {
    resultado.className = "mensaje error";
    resultado.textContent = mensaje;
}

function validarRegistro(event) {
    event.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let textoEdad = document.getElementById("edad").value.trim();
    let correo = document.getElementById("correo").value.trim();
    let clave = document.getElementById("clave").value;
    let confirmar = document.getElementById("confirmar").value;

    // 1. Nombre no vacío.
    if (nombre === "") {
        mostrarError("Escribe tu nombre.");
        return;
    }

    // 2. Edad no vacía.
    if (textoEdad === "") {
        mostrarError("Escribe tu edad.");
        return;
    }

    // 3. Edad entera entre 18 y 100.
    let edad = Number(textoEdad);
    if (!Number.isInteger(edad) || edad < 18 || edad > 100) {
        mostrarError("La edad debe ser un número entero entre 18 y 100.");
        return;
    }

    // 4. Correo con @ y punto.
    if (!correo.includes("@") || !correo.includes(".")) {
        mostrarError("Escribe un correo válido.");
        return;
    }

    // 5. La confirmación debe coincidir con la contraseña.
    if (clave !== confirmar) {
        mostrarError("Las contraseñas no coinciden.");
        return;
    }

    // 6. Todo está bien.
    resultado.className = "mensaje exito";
    resultado.textContent = `Registro exitoso. Bienvenido(a), ${nombre}.`;
}

formulario.addEventListener("reset", function () {
    resultado.textContent = "";
    resultado.className = "mensaje";
});
