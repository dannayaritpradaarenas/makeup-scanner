// menu del celular
function iniciarMenu() {
  const menu = document.getElementById('menu')
  const boton = document.getElementById('boton-menu')

  function cambiarMenu(abrir) {
    menu.classList.toggle('abierto', abrir)
    boton.setAttribute('aria-expanded', abrir)
    boton.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú')
  }

  boton.addEventListener('click', () => {
    const estaAbierto = menu.classList.contains('abierto')
    cambiarMenu(!estaAbierto)
  })

  // tambien se cierra con la tecla esc
  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape') {
      cambiarMenu(false)
    }
  })
}
