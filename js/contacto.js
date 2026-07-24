const formContacto = document.getElementById("formContacto");
const nombreContacto = document.getElementById("nombreContacto");
const emailContacto = document.getElementById("emailContacto");
const mensajeContacto = document.getElementById("mensajeContacto");
const mensajeContactoEnviado = document.getElementById("mensajeContactoEnviado");

function mostrarErrorContacto(idElemento, mensaje) {
  const elemento = document.getElementById(idElemento);
  elemento.textContent = mensaje;
}

function limpiarErrorContacto(idElemento) {
  const elemento = document.getElementById(idElemento);
  elemento.textContent = "";
}

function validarNombreContacto(nombre) {
  const expresionNombre = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
  return expresionNombre.test(nombre) && nombre.trim().length >= 3;
}

function validarEmailContacto(email) {
  const expresionEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return expresionEmail.test(email);
}

function validarMensajeContacto(mensaje) {
  return mensaje.trim().length >= 10;
}

function validarFormularioContacto() {
  let formularioValido = true;

  if (!validarNombreContacto(nombreContacto.value)) {
    mostrarErrorContacto("errorNombreContacto", "El nombre debe contener solo letras y tener al menos 3 caracteres.");
    formularioValido = false;
  } else {
    limpiarErrorContacto("errorNombreContacto");
  }

  if (!validarEmailContacto(emailContacto.value)) {
    mostrarErrorContacto("errorEmailContacto", "Ingrese un correo electrónico válido.");
    formularioValido = false;
  } else {
    limpiarErrorContacto("errorEmailContacto");
  }

  if (!validarMensajeContacto(mensajeContacto.value)) {
    mostrarErrorContacto("errorMensajeContacto", "El mensaje debe tener al menos 10 caracteres.");
    formularioValido = false;
  } else {
    limpiarErrorContacto("errorMensajeContacto");
  }

  return formularioValido;
}

formContacto.addEventListener("submit", function(evento) {
  evento.preventDefault();

  if (validarFormularioContacto()) {
    mensajeContactoEnviado.classList.remove("d-none");
    formContacto.reset();
  } else {
    mensajeContactoEnviado.classList.add("d-none");
  }
});