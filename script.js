let numAzar = Math.floor(Math.random() * 100) + 1;
let numEntrada = document.getElementById('numeroEntrada');
let mensaje = document.getElementById('mensaje');
let intento = document.getElementById('intento');
let boton = document.querySelector('button');
let intentos = 0;

const maxIntentos = 5;

console.log(numAzar); // solo para depuración

function verResultado() {
    let numIngresado = parseInt(numEntrada.value);

    // Validación del número
    if (numIngresado < 1 || numIngresado > 100 || isNaN(numIngresado)) {
        mostrarMensaje('¡Ingresa un número válido entre 1 y 100!', '#ffcc00');
        limpiarInput();
        return;
    }

    intentos++;
    intento.textContent = intentos;
    let intentosRestantes = maxIntentos - intentos;

    // Número correcto
    if (numIngresado === numAzar) {
        mostrarMensaje('¡Felicidades! Adivinaste el número 🎉', '#00ff99');
        finalizarJuego();
        return; // importante: evita que siga ejecutando el código de fallo
    }

    // Número incorrecto: mayor o menor
    let mensajeTxt = numIngresado < numAzar
        ? `El número es mayor al que ingresaste.<br><span class="intentos">Intentos restantes: ${intentosRestantes}</span>`
        : `El número es menor al que ingresaste.<br><span class="intentos">Intentos restantes: ${intentosRestantes}</span>`;

    mostrarMensaje(mensajeTxt, '#ffcc00');
    limpiarInput();

    // Si llegó al máximo de intentos
    if (intentos === maxIntentos) {
        mostrarMensaje(`¡Perdiste! El número era ${numAzar}.`, '#ff2e63');
        finalizarJuego();
    }
}

function mostrarMensaje(texto, color) {
    mensaje.innerHTML = texto;
    mensaje.style.color = color;
    mensaje.style.textShadow = `0 0 10px ${color}`;

    // Reinicia la animación aunque el texto sea igual
    mensaje.classList.remove("animar");
    void mensaje.offsetWidth;
    mensaje.classList.add("animar");
}

// Limpia y enfoca el input
function limpiarInput() {
    numEntrada.value = '';
    numEntrada.focus();
}

// Deshabilita input y botón al finalizar el juego
function finalizarJuego() {
    numEntrada.disabled = true;
    boton.disabled = true;
}
