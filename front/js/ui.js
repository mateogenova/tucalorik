export function mostrar(elemento) {
  elemento.classList.remove("oculto")
}

export function ocultar(elemento) {
  elemento.classList.add("oculto")
}

export function mensaje(elemento, texto, esExito = false) {
  elemento.textContent = texto
  if (esExito) {
    elemento.classList.add("ok")
  } else {
    elemento.classList.remove("ok")
  }
}

function crearSvgAvatarPlaceholder(tamano) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg")
  svg.setAttribute("viewBox", "0 0 24 24")
  svg.setAttribute("width", String(tamano))
  svg.setAttribute("height", String(tamano))
  svg.setAttribute("fill", "#A59268")

  const cabeza = document.createElementNS("http://www.w3.org/2000/svg", "circle")
  cabeza.setAttribute("cx", "12")
  cabeza.setAttribute("cy", "8")
  cabeza.setAttribute("r", "4")

  const cuerpo = document.createElementNS("http://www.w3.org/2000/svg", "path")
  cuerpo.setAttribute("d", "M4 20c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5")

  svg.appendChild(cabeza)
  svg.appendChild(cuerpo)
  return svg
}

export function pintarAvatar(contenedor, fotoPerfil, tamanoIcono = 22) {
  contenedor.innerHTML = ""
  if (fotoPerfil) {
    const img = document.createElement("img")
    img.src = fotoPerfil
    img.alt = "Foto de perfil"
    img.className = "foto-usuario"
    contenedor.appendChild(img)
    return
  }
  contenedor.appendChild(crearSvgAvatarPlaceholder(tamanoIcono))
}

export function pintarPlaceholderRegistro(contenedor, fotoPerfil) {
  contenedor.innerHTML = ""
  if (fotoPerfil) {
    const img = document.createElement("img")
    img.src = fotoPerfil
    img.alt = "Tu foto"
    img.className = "foto-usuario"
    contenedor.appendChild(img)
    return
  }
  const icono = document.createElement("img")
  icono.src = "./iconos/icon_edit.svg"
  icono.alt = "Elegir foto"
  icono.style.width = "32px"
  icono.style.height = "32px"
  contenedor.appendChild(icono)
}

export function renderBarraSemana(contenedor, dias, fechaSeleccionada, alElegirDia) {
  contenedor.innerHTML = ""
  dias.forEach((dia) => {
    const btn = document.createElement("button")
    btn.type = "button"
    btn.className = "dia-semana-btn"

    if (dia.estado === "cumplido") {
      btn.classList.add("dia-cumplido")
    } else if (dia.estado === "no_cumplido") {
      btn.classList.add("dia-no-cumplido")
    } else {
      btn.classList.add("dia-vacio")
    }

    if (dia.fecha === fechaSeleccionada) {
      btn.classList.add("dia-seleccionado")
    }

    if (dia.estado === "futuro") {
      btn.disabled = true
    }

    const letra = document.createElement("span")
    letra.className = "dia-letra"
    letra.textContent = dia.letra

    const cuadro = document.createElement("span")
    cuadro.className = "dia-cuadro"
    if (dia.estado === "cumplido") {
      cuadro.textContent = "✓"
    } else if (dia.estado === "no_cumplido") {
      cuadro.textContent = "×"
    } else {
      cuadro.textContent = "–"
    }

    btn.addEventListener("click", () => alElegirDia(dia.fecha))
    btn.appendChild(letra)
    btn.appendChild(cuadro)
    contenedor.appendChild(btn)
  })
}

export function renderDashboard(elementos, resumen) {
  const { totales, objetivo } = resumen
  const diferencia = objetivo.calorias - totales.calorias

  elementos.caloriasConsumidas.textContent = String(totales.calorias)
  elementos.caloriasObjetivo.textContent = `${objetivo.calorias} kcal`

  elementos.caloriasRestantes.className = "calorias-estado"
  if (Math.abs(diferencia) <= 100 && totales.calorias > 0) {
    elementos.caloriasRestantes.textContent = "¡Dentro del objetivo calórico del día!"
    elementos.caloriasRestantes.classList.add("cumplido")
  } else if (diferencia > 0) {
    elementos.caloriasRestantes.textContent = `Te faltan ${diferencia} kcal para tu objetivo`
  } else {
    elementos.caloriasRestantes.textContent = `Te pasaste por ${Math.abs(diferencia)} kcal`
    elementos.caloriasRestantes.classList.add("excedido")
  }

  const pctCal = Math.min(100, Math.round((totales.calorias / Math.max(1, objetivo.calorias)) * 100))
  elementos.barraCaloriasFill.style.width = `${pctCal}%`

  const calcularPct = (actual, meta) =>
    meta > 0 ? Math.min(100, Math.round((actual / meta) * 100)) : actual > 0 ? 100 : 0

  elementos.macroCarbosTexto.textContent = `${totales.carbohidratos}g / ${objetivo.gramosCarbos}g`
  elementos.barraCarbosFill.style.width = `${calcularPct(totales.carbohidratos, objetivo.gramosCarbos)}%`

  elementos.macroProteinasTexto.textContent = `${totales.proteinas}g / ${objetivo.gramosProteinas}g`
  elementos.barraProteinasFill.style.width = `${calcularPct(totales.proteinas, objetivo.gramosProteinas)}%`

  elementos.macroGrasasTexto.textContent = `${totales.grasas}g / ${objetivo.gramosGrasas}g`
  elementos.barraGrasasFill.style.width = `${calcularPct(totales.grasas, objetivo.gramosGrasas)}%`
}

function crearBloqueMacrosDerecha(item) {
  const derecha = document.createElement("div")
  derecha.className = "fila-derecha"

  const kcal = document.createElement("span")
  kcal.className = "alimento-kcal"
  const fuerte = document.createElement("strong")
  fuerte.textContent = String(item.calorias)
  kcal.appendChild(fuerte)
  kcal.appendChild(document.createTextNode(" kcal"))

  const macros = document.createElement("span")
  macros.className = "alimento-macros"

  const spanC = document.createElement("span")
  spanC.className = "macro-carbos"
  spanC.textContent = `${item.carbohidratos}g`

  const sep1 = document.createElement("span")
  sep1.className = "sep"
  sep1.textContent = "/"

  const spanP = document.createElement("span")
  spanP.className = "macro-proteinas"
  spanP.textContent = `${item.proteinas}g`

  const sep2 = document.createElement("span")
  sep2.className = "sep"
  sep2.textContent = "/"

  const spanG = document.createElement("span")
  spanG.className = "macro-grasas"
  spanG.textContent = `${item.grasas}g`

  macros.appendChild(spanC)
  macros.appendChild(sep1)
  macros.appendChild(spanP)
  macros.appendChild(sep2)
  macros.appendChild(spanG)

  derecha.appendChild(kcal)
  derecha.appendChild(macros)
  return derecha
}

export function extraerGramosBase(porcionTexto) {
  if (typeof porcionTexto !== "string") {
    return null
  }
  const patrones = [
    { regex: /(\d+(?:[.,]\d+)?)\s*g\b/i, factor: 1 },
    { regex: /(\d+(?:[.,]\d+)?)\s*ml\b/i, factor: 1 },
    { regex: /(\d+(?:[.,]\d+)?)\s*kg\b/i, factor: 1000 },
    { regex: /(\d+(?:[.,]\d+)?)\s*fl\s*oz\b/i, factor: 29.5735 },
    { regex: /(\d+(?:[.,]\d+)?)\s*oz\b/i, factor: 28.3495 },
    { regex: /(\d+(?:[.,]\d+)?)\s*lb\b/i, factor: 453.592 }
  ]

  for (const { regex, factor } of patrones) {
    const match = porcionTexto.match(regex)
    if (match) {
      const num = Number(match[1].replace(",", "."))
      if (!isNaN(num) && num > 0) {
        return Math.round(num * factor * 10) / 10
      }
    }
  }
  return null
}

export function calcularPreviewCantidad(base, modo, cantidad) {
  const num = Number(cantidad)
  const gramosBase = extraerGramosBase(base.basePorcion)
  const tieneGramos = gramosBase !== null

  if (isNaN(num) || num <= 0 || (modo === "gramos" && !tieneGramos)) {
    return {
      valido: false,
      calorias: 0,
      carbohidratos: 0,
      proteinas: 0,
      grasas: 0,
      gramosBase: gramosBase,
      tieneGramos: tieneGramos
    }
  }

  const factor = modo === "gramos" ? num / gramosBase : num
  return {
    valido: true,
    calorias: Math.round(base.baseCalorias * factor),
    carbohidratos: Math.round(base.baseCarbohidratos * factor * 10) / 10,
    proteinas: Math.round(base.baseProteinas * factor * 10) / 10,
    grasas: Math.round(base.baseGrasas * factor * 10) / 10,
    gramosBase: gramosBase,
    tieneGramos: tieneGramos
  }
}

export function renderPreviewCantidad(contenedorMacros, elementoNota, base, modo, cantidad) {
  const calc = calcularPreviewCantidad(base, modo, cantidad)
  contenedorMacros.innerHTML = ""
  contenedorMacros.appendChild(crearBloqueMacrosDerecha(calc))

  if (!calc.tieneGramos) {
    elementoNota.textContent = `La porción "${base.basePorcion}" no indica peso en gramos/oz; ingresalo por porciones.`
    mostrar(elementoNota)
  } else if (/\boz\b/i.test(base.basePorcion) && !/\bg\b/i.test(base.basePorcion)) {
    elementoNota.textContent = `Conversión automática: ${base.basePorcion} = ${calc.gramosBase}g.`
    mostrar(elementoNota)
  } else {
    ocultar(elementoNota)
  }

  return calc.valido
}

export function renderConsumos(contenedor, contadorEl, consumos, alEditar, alBorrar) {
  contenedor.innerHTML = ""
  contadorEl.textContent =
    consumos.length === 1 ? "1 alimento" : `${consumos.length} alimentos`

  if (consumos.length === 0) {
    const vacio = document.createElement("p")
    vacio.className = "estado-vacio"
    vacio.textContent = "Todavía no agregaste alimentos para este día."
    contenedor.appendChild(vacio)
    return
  }

  consumos.forEach((item) => {
    const fila = document.createElement("div")
    fila.className = "fila-alimento"

    const izq = document.createElement("div")
    izq.className = "fila-izquierda"

    const nombre = document.createElement("span")
    nombre.className = "alimento-nombre"
    nombre.textContent = item.nombre

    const porcion = document.createElement("span")
    porcion.className = "alimento-porcion"
    porcion.textContent = item.porcion

    izq.appendChild(nombre)
    izq.appendChild(porcion)

    const der = crearBloqueMacrosDerecha(item)

    const btnEditar = document.createElement("button")
    btnEditar.type = "button"
    btnEditar.className = "btn-icono-suave"
    btnEditar.setAttribute("aria-label", "Editar cantidad")
    const imgEditar = document.createElement("img")
    imgEditar.src = "./iconos/icon_edit.svg"
    imgEditar.alt = ""
    btnEditar.appendChild(imgEditar)
    btnEditar.addEventListener("click", () => alEditar(item))

    const btnBorrar = document.createElement("button")
    btnBorrar.type = "button"
    btnBorrar.className = "btn-icono-suave"
    btnBorrar.setAttribute("aria-label", "Eliminar alimento")
    const imgBorrar = document.createElement("img")
    imgBorrar.src = "./iconos/delete_icon.svg"
    imgBorrar.alt = ""
    btnBorrar.appendChild(imgBorrar)
    btnBorrar.addEventListener("click", () => alBorrar(item._id))

    der.appendChild(btnEditar)
    der.appendChild(btnBorrar)
    fila.appendChild(izq)
    fila.appendChild(der)
    contenedor.appendChild(fila)
  })
}

export function renderResultadosBusqueda(
  contenedor,
  resultados,
  idSeleccionado,
  alSeleccionar,
  alVerCreador
) {
  contenedor.innerHTML = ""

  if (resultados.length === 0) {
    const vacio = document.createElement("p")
    vacio.className = "estado-vacio"
    vacio.textContent = "No encontramos alimentos con esa búsqueda."
    contenedor.appendChild(vacio)
    return
  }

  resultados.forEach((item) => {
    const fila = document.createElement("div")
    fila.className = "fila-alimento"
    fila.style.cursor = "pointer"
    if (idSeleccionado === item.id) {
      fila.classList.add("seleccionada")
    }

    const izq = document.createElement("div")
    izq.className = "fila-izquierda"

    const nombre = document.createElement("span")
    nombre.className = "alimento-nombre"
    nombre.textContent = item.nombre

    const porcion = document.createElement("span")
    porcion.className = "alimento-porcion"
    porcion.textContent = item.porcion

    izq.appendChild(nombre)
    izq.appendChild(porcion)

    if (item.creador) {
      const btnCreador = document.createElement("button")
      btnCreador.type = "button"
      btnCreador.className = "creador-link"

      const miniAvatar = document.createElement("span")
      miniAvatar.className = "creador-mini-avatar"
      pintarAvatar(miniAvatar, item.creador.fotoPerfil, 13)

      const arroba = document.createElement("span")
      arroba.textContent = `@${item.creador.username}`

      btnCreador.appendChild(miniAvatar)
      btnCreador.appendChild(arroba)
      btnCreador.addEventListener("click", (evento) => {
        evento.stopPropagation()
        alVerCreador(item.creador._id)
      })
      izq.appendChild(btnCreador)
    }

    const der = crearBloqueMacrosDerecha(item)

    fila.addEventListener("click", () => alSeleccionar(item))
    fila.appendChild(izq)
    fila.appendChild(der)
    contenedor.appendChild(fila)
  })
}

export function renderMisAlimentos(contenedor, alimentos, alAlternarVisibilidad, alEditar, alBorrar) {
  contenedor.innerHTML = ""

  if (alimentos.length === 0) {
    const vacio = document.createElement("p")
    vacio.className = "estado-vacio"
    vacio.textContent = "Todavía no creaste ningún alimento."
    contenedor.appendChild(vacio)
    return
  }

  alimentos.forEach((alimento) => {
    const fila = document.createElement("div")
    fila.className = "fila-perfil-alimento"

    const info = document.createElement("div")
    info.className = "fila-izquierda"

    const nombre = document.createElement("span")
    nombre.className = "alimento-nombre"
    nombre.textContent = alimento.nombre

    const porcion = document.createElement("span")
    porcion.className = "alimento-porcion"
    porcion.textContent = `${alimento.porcion} · ${alimento.calorias} kcal`

    info.appendChild(nombre)
    info.appendChild(porcion)

    const acciones = document.createElement("div")
    acciones.className = "perfil-alimento-acciones"

    const btnVis = document.createElement("button")
    btnVis.type = "button"
    btnVis.className = `btn-visibilidad ${alimento.publico ? "es-publico" : "es-privado"}`
    const iconoVis = document.createElement("img")
    iconoVis.src = alimento.publico ? "./iconos/icon_public.svg" : "./iconos/icon_privado.svg"
    iconoVis.alt = ""
    const textoVis = document.createElement("span")
    textoVis.textContent = alimento.publico ? "Público" : "Privado"
    btnVis.appendChild(iconoVis)
    btnVis.appendChild(textoVis)
    btnVis.addEventListener("click", () => alAlternarVisibilidad(alimento))

    const btnEditar = document.createElement("button")
    btnEditar.type = "button"
    btnEditar.className = "btn-icono-suave"
    btnEditar.setAttribute("aria-label", "Editar alimento")
    const imgEditar = document.createElement("img")
    imgEditar.src = "./iconos/icon_edit.svg"
    imgEditar.alt = ""
    btnEditar.appendChild(imgEditar)
    btnEditar.addEventListener("click", () => alEditar(alimento))

    const btnBorrar = document.createElement("button")
    btnBorrar.type = "button"
    btnBorrar.className = "btn-icono-suave"
    btnBorrar.setAttribute("aria-label", "Borrar alimento")
    const imgBorrar = document.createElement("img")
    imgBorrar.src = "./iconos/delete_icon.svg"
    imgBorrar.alt = ""
    btnBorrar.appendChild(imgBorrar)
    btnBorrar.addEventListener("click", () => alBorrar(alimento._id))

    acciones.appendChild(btnVis)
    acciones.appendChild(btnEditar)
    acciones.appendChild(btnBorrar)

    fila.appendChild(info)
    fila.appendChild(acciones)
    contenedor.appendChild(fila)
  })
}

export function renderAlimentosPublicos(contenedor, alimentos) {
  contenedor.innerHTML = ""

  if (alimentos.length === 0) {
    const vacio = document.createElement("p")
    vacio.className = "estado-vacio"
    vacio.textContent = "Este usuario no tiene alimentos públicos todavía."
    contenedor.appendChild(vacio)
    return
  }

  alimentos.forEach((alimento) => {
    const fila = document.createElement("div")
    fila.className = "fila-alimento"

    const izq = document.createElement("div")
    izq.className = "fila-izquierda"

    const nombre = document.createElement("span")
    nombre.className = "alimento-nombre"
    nombre.textContent = alimento.nombre

    const porcion = document.createElement("span")
    porcion.className = "alimento-porcion"
    porcion.textContent = alimento.porcion

    izq.appendChild(nombre)
    izq.appendChild(porcion)

    const der = crearBloqueMacrosDerecha(alimento)

    fila.appendChild(izq)
    fila.appendChild(der)
    contenedor.appendChild(fila)
  })
}
