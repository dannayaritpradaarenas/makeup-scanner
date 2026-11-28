const coloresPorSubtono = {
  calido: { rubor: 'Durazno o coral', sombras: 'Dorados, cobre y marrones', labial: 'Terracota o nude cálido' },
  frio: { rubor: 'Rosa o malva', sombras: 'Grises, ciruela y plateados', labial: 'Rosa frío o frambuesa' },
  neutro: { rubor: 'Rosa suave', sombras: 'Tonos tierra y champaña', labial: 'Nude rosado' },
}

function elegirBase(piel, ocasion) {
  const cobertura = ocasion === 'noche' ? 'cobertura media a alta' : 'cobertura ligera'
  let acabado = ''

  switch (piel) {
    case 'grasa':
      acabado = 'Mate'
      break
    case 'seca':
      acabado = 'Luminosa e hidratante'
      break
    default:
      acabado = 'Satinada'
  }

  return `${acabado}, ${cobertura}`
}

function armarSugerencia(subtono, piel, ocasion) {
  const colores = coloresPorSubtono[subtono]

  const sugerencia = [
    { producto: 'Base', detalle: elegirBase(piel, ocasion) },
    { producto: 'Rubor', detalle: colores.rubor },
    { producto: 'Sombras', detalle: colores.sombras },
    { producto: 'Labial', detalle: colores.labial },
  ]

  // de noche se marca mas la mirada
  if (ocasion === 'noche') {
    sugerencia.push({ producto: 'Extra', detalle: 'Delineado y un poco de iluminador' })
  }

  return sugerencia
}

function mostrarSugerencia(sugerencia) {
  const lista = document.getElementById('lista-sugerencia')
  lista.textContent = ''

  for (const item of sugerencia) {
    const fila = document.createElement('li')
    const nombre = document.createElement('strong')

    nombre.textContent = `${item.producto}: `
    fila.append(nombre, item.detalle)
    lista.appendChild(fila)
  }
}

function iniciarRecomendador() {
  const formulario = document.getElementById('form-recomendador')

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault()

    const { subtono, piel, ocasion } = formulario.elements
    const sugerencia = armarSugerencia(subtono.value, piel.value, ocasion.value)

    document.getElementById('texto-sugerencia').textContent = `Estos son los ${sugerencia.length} puntos para tu look:`
    mostrarSugerencia(sugerencia)
  })
}
