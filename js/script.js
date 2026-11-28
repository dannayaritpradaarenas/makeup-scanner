// aca arranca todo, cada parte esta en su archivo
document.addEventListener('DOMContentLoaded', () => {
  pintarIconos()
  iniciarTema()
  iniciarMenu()

  // esto solo esta en el inicio
  if (document.getElementById('form-contacto')) {
    iniciarModal()
    iniciarRecomendador()
    iniciarFormulario()
  }
})
