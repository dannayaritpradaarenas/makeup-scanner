const temaGuardado = localStorage.getItem('tema')
const sistemaOscuro = window.matchMedia('(prefers-color-scheme: dark)').matches

// si nunca ha elegido tema se usa el del sistema
if (temaGuardado === 'oscuro' || (temaGuardado === null && sistemaOscuro)) {
  document.documentElement.classList.add('oscuro')
}

function actualizarTextoTema() {
  const esOscuro = document.documentElement.classList.contains('oscuro')
  const nombre = esOscuro ? 'Noche' : 'Claro'

  document.getElementById('texto-tema').textContent = nombre
  document.getElementById('boton-tema').setAttribute('aria-label', `Cambiar tema, ahora: ${nombre}`)
}

function iniciarTema() {
  actualizarTextoTema()

  document.getElementById('boton-tema').addEventListener('click', () => {
    const esOscuro = document.documentElement.classList.toggle('oscuro')
    localStorage.setItem('tema', esOscuro ? 'oscuro' : 'claro')
    actualizarTextoTema()
  })
}
