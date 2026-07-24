const preciosDestinos = {
  "bariloche": {
    nombre: "Bariloche",
    precio: 50000,
    excursion: "Circuito Chico",
    precioExcursion: 28000
  },
  "mendoza": {
    nombre: "Mendoza",
    precio: 45000,
    excursion: "Bodegas y viñedos",
    precioExcursion: 22000
  },
  "cataratas": {
    nombre: "Cataratas",
    precio: 55000,
    excursion: "Paseo por Cataratas",
    precioExcursion: 35000
  },
  "salta": {
    nombre: "Salta",
    precio: 40000,
    excursion: "Quebrada y pueblos norteños",
    precioExcursion: 18000
  },
  "ushuaia": {
    nombre: "Ushuaia",
    precio: 65000,
    excursion: "Parque Nacional",
    precioExcursion: 42000
  },
  "mar-del-plata": {
    nombre: "Mar del Plata",
    precio: 35000,
    excursion: "Paseo costero",
    precioExcursion: 15000
  }
};

const formReserva = document.getElementById("formReserva");
const inputNombre = document.getElementById("nombre");
const inputEmail = document.getElementById("email");
const selectDestino = document.getElementById("destino");
const inputPersonas = document.getElementById("personas");
const inputDias = document.getElementById("dias");
const selectAlojamiento = document.getElementById("alojamiento");
const extras = document.querySelectorAll(".extra");
const checkExcursion = document.getElementById("excursion");
const labelExcursion = document.getElementById("labelExcursion");

const btnCalcular = document.getElementById("btnCalcular");
const btnConfirmar = document.getElementById("btnConfirmar");

const resumenReserva = document.getElementById("resumenReserva");
const mensajeReserva = document.getElementById("mensajeReserva");

function mostrarError(idElemento, mensaje) {
  const elemento = document.getElementById(idElemento);
  elemento.textContent = mensaje;
}

function limpiarError(idElemento) {
  const elemento = document.getElementById(idElemento);
  elemento.textContent = "";
}

function validarNombre(nombre) {
  const expresionNombre = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
  return expresionNombre.test(nombre) && nombre.trim().length >= 3;
}

function validarEmail(email) {
  const expresionEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return expresionEmail.test(email);
}

function validarNumero(valor) {
  return Number(valor) > 0;
}

function validarFormulario(mostrarMensajes) {
  let formularioValido = true;

  if (!validarNombre(inputNombre.value)) {
    formularioValido = false;

    if (mostrarMensajes) {
      mostrarError("errorNombre", "El nombre debe contener solo letras y tener al menos 3 caracteres.");
    }
  } else {
    limpiarError("errorNombre");
  }

  if (!validarEmail(inputEmail.value)) {
    formularioValido = false;

    if (mostrarMensajes) {
      mostrarError("errorEmail", "Ingrese un correo electrónico válido.");
    }
  } else {
    limpiarError("errorEmail");
  }

  if (selectDestino.value === "") {
    formularioValido = false;

    if (mostrarMensajes) {
      mostrarError("errorDestino", "Seleccione un destino turístico.");
    }
  } else {
    limpiarError("errorDestino");
  }

  if (!validarNumero(inputPersonas.value)) {
    formularioValido = false;

    if (mostrarMensajes) {
      mostrarError("errorPersonas", "La cantidad de personas debe ser mayor a 0.");
    }
  } else {
    limpiarError("errorPersonas");
  }

  if (!validarNumero(inputDias.value)) {
    formularioValido = false;

    if (mostrarMensajes) {
      mostrarError("errorDias", "La cantidad de días debe ser mayor a 0.");
    }
  } else {
    limpiarError("errorDias");
  }

  return formularioValido;
}

function actualizarControles() {
  const destinoSeleccionado = selectDestino.value !== "";

  selectAlojamiento.disabled = !destinoSeleccionado;

  if (destinoSeleccionado) {
    const destinoElegido = preciosDestinos[selectDestino.value];

    checkExcursion.value = destinoElegido.precioExcursion;
    labelExcursion.textContent = `${destinoElegido.excursion} + $${destinoElegido.precioExcursion}`;
  } else {
    checkExcursion.value = 0;
    labelExcursion.textContent = "Excursión según destino";
  }

  extras.forEach(function(extra) {
    extra.disabled = !destinoSeleccionado;

    if (!destinoSeleccionado) {
      extra.checked = false;
    }
  });

  btnCalcular.disabled = !validarFormulario(false);
  btnConfirmar.disabled = true;
  mensajeReserva.classList.add("d-none");
}

function obtenerCostoExtras() {
  let totalExtras = 0;

  extras.forEach(function(extra) {
    if (extra.checked) {
      totalExtras += Number(extra.value);
    }
  });

  return totalExtras;
}

function calcularTotalReserva() {
  if (!validarFormulario(true)) {
    btnConfirmar.disabled = true;
    return null;
  }

  const destinoElegido = preciosDestinos[selectDestino.value];
  const cantidadPersonas = Number(inputPersonas.value);
  const cantidadDias = Number(inputDias.value);
  const precioAlojamiento = Number(selectAlojamiento.value);
  const costoExtras = obtenerCostoExtras();

  const subtotalDestino = destinoElegido.precio * cantidadPersonas * cantidadDias;
  const subtotalAlojamiento = precioAlojamiento * cantidadPersonas * cantidadDias;
  const totalReserva = subtotalDestino + subtotalAlojamiento + costoExtras;

  const reserva = {
  nombre: inputNombre.value.trim(),
  email: inputEmail.value.trim(),
  destino: destinoElegido.nombre,
  personas: cantidadPersonas,
  dias: cantidadDias,
  alojamiento: precioAlojamiento,
  excursion: checkExcursion.checked ? destinoElegido.excursion : "Sin excursión",
  extras: costoExtras,
  total: totalReserva
};

  resumenReserva.innerHTML = `
    <ul>
      <li><strong>Cliente:</strong> ${reserva.nombre}</li>
      <li><strong>Email:</strong> ${reserva.email}</li>
      <li><strong>Destino:</strong> ${reserva.destino}</li>
      <li><strong>Personas:</strong> ${reserva.personas}</li>
      <li><strong>Días:</strong> ${reserva.dias}</li>
      <li><strong>Subtotal destino:</strong> $${subtotalDestino}</li>
      <li><strong>Alojamiento adicional:</strong> $${subtotalAlojamiento}</li>
      <li><strong>Excursión:</strong> ${reserva.excursion}</li>
      <li><strong>Extras:</strong> $${costoExtras}</li>
    </ul>
    <p class="total-reserva">Total: $${totalReserva}</p>
  `;

  btnConfirmar.disabled = false;
  return reserva;
}

function guardarReserva(reserva) {
  localStorage.setItem("reservaTurismoRama", JSON.stringify(reserva));
  mensajeReserva.classList.remove("d-none");
}

function cargarDestinoDesdeURL() {
  const parametros = new URLSearchParams(window.location.search);
  const destino = parametros.get("destino");

  if (destino && preciosDestinos[destino]) {
    selectDestino.value = destino;
  }

  actualizarControles();
}

btnCalcular.addEventListener("click", function() {
  calcularTotalReserva();
});

btnCalcular.addEventListener("mouseenter", function() {
  btnCalcular.classList.add("boton-destacado");
});

btnCalcular.addEventListener("mouseleave", function() {
  btnCalcular.classList.remove("boton-destacado");
});

formReserva.addEventListener("submit", function(evento) {
  evento.preventDefault();

  const reservaCalculada = calcularTotalReserva();

  if (reservaCalculada !== null) {
    guardarReserva(reservaCalculada);
  }
});

inputNombre.addEventListener("input", actualizarControles);
inputEmail.addEventListener("input", actualizarControles);
selectDestino.addEventListener("change", actualizarControles);
inputPersonas.addEventListener("input", actualizarControles);
inputDias.addEventListener("input", actualizarControles);
selectAlojamiento.addEventListener("change", actualizarControles);

extras.forEach(function(extra) {
  extra.addEventListener("change", actualizarControles);
});

cargarDestinoDesdeURL();