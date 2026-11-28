// aviso de los botones de descarga, cuando la app este en las tiendas se cambian por enlaces
function iniciarModal() {
  const modal = document.getElementById('modal-tienda')
  const texto = document.getElementById('modal-texto')
  const botones = document.querySelectorAll('[data-tienda]')

  for (const boton of botones) {
    boton.addEventListener('click', () => {
      texto.textContent = `El enlace para ${boton.dataset.tienda} todavía no está disponible.`
      modal.showModal()
    })
  }

  document.getElementById('cerrar-modal').addEventListener('click', () => modal.close())
}
