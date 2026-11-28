const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// cada funcion devuelve el error, si devuelve vacio es porque esta bien
const validaciones = {
  nombre: (campo) => {
    const nombre = campo.value.trim()
    if (nombre === '') return 'Escribe tu nombre.'
    if (nombre.length < 3) return 'El nombre debe tener mínimo 3 letras.'
    return ''
  },
  correo: (campo) => {
    const correo = campo.value.trim()
    if (correo === '') return 'Escribe tu correo.'
    if (!formatoCorreo.test(correo)) return 'El correo no es válido, ejemplo: nombre@correo.com'
    return ''
  },
  motivo: (campo) => (campo.value === '' ? 'Selecciona un motivo.' : ''),
  mensaje: (campo) => {
    const mensaje = campo.value.trim()
    if (mensaje === '') return 'Escribe un mensaje.'
    if (mensaje.length < 10) return 'El mensaje debe tener mínimo 10 letras.'
    return ''
  },
  acepto: (campo) => (campo.checked ? '' : 'Debes aceptar los términos.'),
}

function validarCampo(campo) {
  const error = validaciones[campo.name](campo)

  document.getElementById(`error-${campo.name}`).textContent = error
  campo.classList.toggle('invalido', error !== '')
  campo.setAttribute('aria-invalid', error !== '')

  return error === ''
}

// no hay servidor, entonces los mensajes quedan en el navegador
function guardarMensaje(datos) {
  const mensajes = JSON.parse(localStorage.getItem('mensajes')) || []
  mensajes.push(datos)
  localStorage.setItem('mensajes', JSON.stringify(mensajes))
}

function iniciarFormulario() {
  const formulario = document.getElementById('form-contacto')
  const exito = document.getElementById('mensaje-exito')
  const contador = document.getElementById('contador')
  const campos = formulario.elements

  campos.mensaje.addEventListener('input', () => {
    contador.textContent = `${campos.mensaje.value.length} / 300`
  })

  // se valida al salir de cada campo
  for (const nombre in validaciones) {
    campos[nombre].addEventListener('change', () => validarCampo(campos[nombre]))
  }

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault()
    exito.textContent = ''
    let primerError = null

    for (const nombre in validaciones) {
      const campo = campos[nombre]
      const esValido = validarCampo(campo)

      if (!esValido && primerError === null) {
        primerError = campo
      }
    }

    if (primerError !== null) {
      primerError.focus()
      return
    }

    guardarMensaje({
      nombre: campos.nombre.value.trim(),
      correo: campos.correo.value.trim(),
      motivo: campos.motivo.value,
      mensaje: campos.mensaje.value.trim(),
    })

    exito.textContent = `Gracias ${campos.nombre.value.trim()}, tu mensaje quedó guardado.`
    formulario.reset()
    contador.textContent = '0 / 300'
  })
}
