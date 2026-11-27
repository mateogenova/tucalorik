import {
  cerrarSesion,
  estaLogueado,
  getToken,
  getUsuarioActual,
  login,
  registrar,
  setUsuarioActual
} from "./auth.js"
import {
  actualizarMiPerfil,
  agregarConsumo,
  borrarAlimento,
  borrarConsumo,
  buscarAlimentos,
  crearAlimento,
  editarAlimento,
  editarConsumo,
  guardarObjetivo,
  obtenerConsumosDia,
  obtenerDetalleFatSecret,
  obtenerMiPerfil,
  obtenerMisAlimentos,
  obtenerPerfilPublico,
  obtenerSemana
} from "./api.js"
import {
  extraerGramosBase,
  mensaje,
  mostrar,
  ocultar,
  pintarAvatar,
  pintarPlaceholderRegistro,
  renderAlimentosPublicos,
  renderBarraSemana,
  renderConsumos,
  renderDashboard,
  renderMisAlimentos,
  renderPreviewCantidad,
  renderResultadosBusqueda
} from "./ui.js"

// ----- referencias al HTML -----
const btnLogoHome = document.querySelector("#btnLogoHome")
const btnLogout = document.querySelector("#btnLogout")
const btnAvatarHeader = document.querySelector("#btnAvatarHeader")
const avatarHeaderContenido = document.querySelector("#avatarHeaderContenido")

const vistaLogin = document.querySelector("#vistaLogin")
const loginEmail = document.querySelector("#loginEmail")
const loginPassword = document.querySelector("#loginPassword")
const btnToggleLoginPass = document.querySelector("#btnToggleLoginPass")
const btnLogin = document.querySelector("#btnLogin")
const msgLogin = document.querySelector("#msgLogin")
const btnIrARegistro = document.querySelector("#btnIrARegistro")

const vistaRegistro = document.querySelector("#vistaRegistro")
const btnElegirFotoRegistro = document.querySelector("#btnElegirFotoRegistro")
const previewFotoRegistro = document.querySelector("#previewFotoRegistro")
const inputFotoRegistro = document.querySelector("#inputFotoRegistro")
const regUsername = document.querySelector("#regUsername")
const regEmail = document.querySelector("#regEmail")
const regPassword = document.querySelector("#regPassword")
const regRepetirPassword = document.querySelector("#regRepetirPassword")
const btnToggleRegPass = document.querySelector("#btnToggleRegPass")
const btnToggleRegRepPass = document.querySelector("#btnToggleRegRepPass")
const btnRegistrar = document.querySelector("#btnRegistrar")
const msgRegistro = document.querySelector("#msgRegistro")
const btnIrALogin = document.querySelector("#btnIrALogin")

const vistaHome = document.querySelector("#vistaHome")
const barraSemana = document.querySelector("#barraSemana")
const btnDiaAnterior = document.querySelector("#btnDiaAnterior")
const btnDiaSiguiente = document.querySelector("#btnDiaSiguiente")
const btnAbrirCalendario = document.querySelector("#btnAbrirCalendario")
const textoFechaActual = document.querySelector("#textoFechaActual")
const inputCalendario = document.querySelector("#inputCalendario")

const caloriasConsumidas = document.querySelector("#caloriasConsumidas")
const caloriasObjetivo = document.querySelector("#caloriasObjetivo")
const caloriasRestantes = document.querySelector("#caloriasRestantes")
const barraCaloriasFill = document.querySelector("#barraCaloriasFill")
const macroCarbosTexto = document.querySelector("#macroCarbosTexto")
const barraCarbosFill = document.querySelector("#barraCarbosFill")
const macroProteinasTexto = document.querySelector("#macroProteinasTexto")
const barraProteinasFill = document.querySelector("#barraProteinasFill")
const macroGrasasTexto = document.querySelector("#macroGrasasTexto")
const barraGrasasFill = document.querySelector("#barraGrasasFill")
const btnCambiarObjetivo = document.querySelector("#btnCambiarObjetivo")

const contadorConsumos = document.querySelector("#contadorConsumos")
const msgHome = document.querySelector("#msgHome")
const listaConsumos = document.querySelector("#listaConsumos")
const btnAbrirBuscarAlimento = document.querySelector("#btnAbrirBuscarAlimento")

const vistaPerfil = document.querySelector("#vistaPerfil")
const btnVolverDesdePerfil = document.querySelector("#btnVolverDesdePerfil")
const perfilAvatarGrande = document.querySelector("#perfilAvatarGrande")
const perfilUsernameTexto = document.querySelector("#perfilUsernameTexto")
const btnEditarUsername = document.querySelector("#btnEditarUsername")
const editorUsernameWrap = document.querySelector("#editorUsernameWrap")
const inputNuevoUsername = document.querySelector("#inputNuevoUsername")
const btnGuardarUsername = document.querySelector("#btnGuardarUsername")
const btnCancelarUsername = document.querySelector("#btnCancelarUsername")
const perfilEmailTexto = document.querySelector("#perfilEmailTexto")
const btnCambiarFoto = document.querySelector("#btnCambiarFoto")
const inputFotoPerfil = document.querySelector("#inputFotoPerfil")
const msgPerfil = document.querySelector("#msgPerfil")
const listaMisAlimentos = document.querySelector("#listaMisAlimentos")
const btnCrearAlimentoDesdePerfil = document.querySelector("#btnCrearAlimentoDesdePerfil")

const vistaPerfilPublico = document.querySelector("#vistaPerfilPublico")
const btnVolverDesdePublico = document.querySelector("#btnVolverDesdePublico")
const publicoAvatarGrande = document.querySelector("#publicoAvatarGrande")
const publicoUsernameTexto = document.querySelector("#publicoUsernameTexto")
const listaAlimentosPublicos = document.querySelector("#listaAlimentosPublicos")

const modalBuscarAlimento = document.querySelector("#modalBuscarAlimento")
const inputBuscarAlimento = document.querySelector("#inputBuscarAlimento")
const textoResultadosBusqueda = document.querySelector("#textoResultadosBusqueda")
const msgBuscarAlimento = document.querySelector("#msgBuscarAlimento")
const listaResultadosAlimentos = document.querySelector("#listaResultadosAlimentos")
const panelCantidadAgregar = document.querySelector("#panelCantidadAgregar")
const agregarAlimentoTitulo = document.querySelector("#agregarAlimentoTitulo")
const agregarAlimentoBase = document.querySelector("#agregarAlimentoBase")
const btnAgregarModoPorcion = document.querySelector("#btnAgregarModoPorcion")
const btnAgregarModoGramos = document.querySelector("#btnAgregarModoGramos")
const wrapSelectPorcion = document.querySelector("#wrapSelectPorcion")
const selectPorcionFatSecret = document.querySelector("#selectPorcionFatSecret")
const inputAgregarCantidad = document.querySelector("#inputAgregarCantidad")
const unidadAgregarCantidad = document.querySelector("#unidadAgregarCantidad")
const previewAgregarMacros = document.querySelector("#previewAgregarMacros")
const notaRefAgregar = document.querySelector("#notaRefAgregar")
const btnConfirmarAgregarAlimento = document.querySelector("#btnConfirmarAgregarAlimento")
const btnIrACrearAlimento = document.querySelector("#btnIrACrearAlimento")

const modalEditarConsumo = document.querySelector("#modalEditarConsumo")
const editarConsumoTitulo = document.querySelector("#editarConsumoTitulo")
const editarConsumoBase = document.querySelector("#editarConsumoBase")
const btnEditarModoPorcion = document.querySelector("#btnEditarModoPorcion")
const btnEditarModoGramos = document.querySelector("#btnEditarModoGramos")
const inputEditarCantidad = document.querySelector("#inputEditarCantidad")
const unidadEditarCantidad = document.querySelector("#unidadEditarCantidad")
const previewEditarMacros = document.querySelector("#previewEditarMacros")
const notaRefEditar = document.querySelector("#notaRefEditar")
const msgEditarConsumo = document.querySelector("#msgEditarConsumo")
const btnGuardarEditarConsumo = document.querySelector("#btnGuardarEditarConsumo")
const btnCancelarEditarConsumo = document.querySelector("#btnCancelarEditarConsumo")

const modalCrearAlimento = document.querySelector("#modalCrearAlimento")
const tituloModalCrearAlimento = document.querySelector("#tituloModalCrearAlimento")
const alimentoNombre = document.querySelector("#alimentoNombre")
const alimentoPorcion = document.querySelector("#alimentoPorcion")
const alimentoCalorias = document.querySelector("#alimentoCalorias")
const alimentoCarbos = document.querySelector("#alimentoCarbos")
const alimentoProteinas = document.querySelector("#alimentoProteinas")
const alimentoGrasas = document.querySelector("#alimentoGrasas")
const alimentoPublico = document.querySelector("#alimentoPublico")
const msgCrearAlimento = document.querySelector("#msgCrearAlimento")
const btnGuardarAlimento = document.querySelector("#btnGuardarAlimento")
const btnCancelarCrearAlimento = document.querySelector("#btnCancelarCrearAlimento")

const modalCambiarObjetivo = document.querySelector("#modalCambiarObjetivo")
const alcanceObjetivoTexto = document.querySelector("#alcanceObjetivoTexto")
const inputObjetivoCalorias = document.querySelector("#inputObjetivoCalorias")
const btnRestaurarOMS = document.querySelector("#btnRestaurarOMS")
const sliderCarbos = document.querySelector("#sliderCarbos")
const sliderProteinas = document.querySelector("#sliderProteinas")
const sliderGrasas = document.querySelector("#sliderGrasas")
const infoSliderCarbos = document.querySelector("#infoSliderCarbos")
const infoSliderProteinas = document.querySelector("#infoSliderProteinas")
const infoSliderGrasas = document.querySelector("#infoSliderGrasas")
const estadoSumaMacros = document.querySelector("#estadoSumaMacros")
const msgObjetivo = document.querySelector("#msgObjetivo")
const btnGuardarObjetivo = document.querySelector("#btnGuardarObjetivo")
const btnCancelarObjetivo = document.querySelector("#btnCancelarObjetivo")

// ----- estado de pantalla -----
let fotoRegistroBase64 = ""
let fechaSeleccionada = obtenerFechaHoyLocal()
let resumenDiaActual = null
let resultadosBusquedaActual = []
let alimentoSeleccionado = null
let porcionesFatSecretActual = []
let consumoEditando = null
let idAlimentoEditando = null
let origenCrearAlimento = "busqueda"
let timerBusqueda = null

// ----- utilidades de fechas e imagenes -----
function obtenerFechaHoyLocal() {
  const ahora = new Date()
  const y = ahora.getFullYear()
  const m = String(ahora.getMonth() + 1).padStart(2, "0")
  const d = String(ahora.getDate()).padStart(2, "0")
  return `${y}-${m}-${d}`
}

function sumarDiasFecha(fechaStr, dias) {
  const [y, m, d] = fechaStr.split("-").map(Number)
  const dt = new Date(Date.UTC(y, m - 1, d + dias))
  return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, "0")}-${String(
    dt.getUTCDate()
  ).padStart(2, "0")}`
}

function formatearFechaEtiqueta(fechaStr) {
  const hoy = obtenerFechaHoyLocal()
  const ayer = sumarDiasFecha(hoy, -1)
  const [y, m, d] = fechaStr.split("-").map(Number)
  const dt = new Date(y, m - 1, d)

  const meses = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
  ]
  const diasSemana = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"]

  if (fechaStr === hoy) {
    return `Hoy, ${d} ${meses[m - 1]}`
  }
  if (fechaStr === ayer) {
    return `Ayer, ${d} ${meses[m - 1]}`
  }
  return `${diasSemana[dt.getDay()]}, ${d} ${meses[m - 1]}`
}

function redimensionarImagenArchivo(archivo) {
  return new Promise((resolve, reject) => {
    const lector = new FileReader()
    lector.onload = () => {
      const img = new Image()
      img.onload = () => {
        const tamano = 220
        const canvas = document.createElement("canvas")
        canvas.width = tamano
        canvas.height = tamano
        const ctx = canvas.getContext("2d")

        const ladoMenor = Math.min(img.width, img.height)
        const origenX = (img.width - ladoMenor) / 2
        const origenY = (img.height - ladoMenor) / 2
        ctx.drawImage(img, origenX, origenY, ladoMenor, ladoMenor, 0, 0, tamano, tamano)

        resolve(canvas.toDataURL("image/jpeg", 0.82))
      }
      img.onerror = () => reject(new Error("No se pudo procesar la imagen"))
      img.src = lector.result
    }
    lector.onerror = () => reject(new Error("No se pudo leer el archivo"))
    lector.readAsDataURL(archivo)
  })
}

// ----- navegacion y errores de sesion -----
function actualizarHeader() {
  const usuario = getUsuarioActual()
  if (estaLogueado() && usuario) {
    mostrar(btnLogout)
    avatarHeaderContenido.classList.remove("avatar-header-placeholder")
    pintarAvatar(avatarHeaderContenido, usuario.fotoPerfil, 20)
    btnAvatarHeader.disabled = false
  } else {
    ocultar(btnLogout)
    avatarHeaderContenido.classList.add("avatar-header-placeholder")
    pintarAvatar(avatarHeaderContenido, "", 20)
    btnAvatarHeader.disabled = true
  }
}

function mostrarVista(vistaObjetivo) {
  ocultar(vistaLogin)
  ocultar(vistaRegistro)
  ocultar(vistaHome)
  ocultar(vistaPerfil)
  ocultar(vistaPerfilPublico)
  mostrar(vistaObjetivo)
}

function manejarErrorApi(error, elementoMensaje) {
  if (error.status === 401) {
    cerrarSesion()
    actualizarHeader()
    cerrarTodosLosModales()
    mostrarVista(vistaLogin)
    mensaje(msgLogin, "Tu sesión venció, volvé a iniciar sesión")
    return
  }
  if (elementoMensaje) {
    mensaje(elementoMensaje, error.message)
  }
}

function cerrarTodosLosModales() {
  ocultar(modalBuscarAlimento)
  ocultar(modalEditarConsumo)
  ocultar(modalCrearAlimento)
  ocultar(modalCambiarObjetivo)
}

function obtenerBaseDeAlimento(item) {
  return {
    basePorcion: item.basePorcion || item.porcion,
    baseCalorias: item.basePorcion ? item.baseCalorias : item.calorias,
    baseCarbohidratos: item.basePorcion ? item.baseCarbohidratos : item.carbohidratos,
    baseProteinas: item.basePorcion ? item.baseProteinas : item.proteinas,
    baseGrasas: item.basePorcion ? item.baseGrasas : item.grasas
  }
}

function crearControladorCantidad(refs) {
  let baseActual = null
  let modoActual = "porciones"

  function refrescar() {
    const gramosBase = baseActual ? extraerGramosBase(baseActual.basePorcion) : null
    refs.btnGramos.disabled = !gramosBase
    if (!gramosBase && modoActual === "gramos") {
      modoActual = "porciones"
      refs.input.value = "1"
    }

    refs.btnPorcion.classList.toggle("activo", modoActual === "porciones")
    refs.btnGramos.classList.toggle("activo", modoActual === "gramos")
    refs.unidad.textContent = modoActual === "gramos" ? "g" : "porciones"

    if (!baseActual) {
      refs.btnConfirmar.disabled = true
      return
    }
    const valido = renderPreviewCantidad(
      refs.preview,
      refs.nota,
      baseActual,
      modoActual,
      refs.input.value
    )
    refs.btnConfirmar.disabled = !valido
  }

  function cambiarModo(nuevoModo) {
    if (modoActual === nuevoModo || !baseActual) {
      return
    }
    const gramosBase = extraerGramosBase(baseActual.basePorcion)
    if (nuevoModo === "gramos" && !gramosBase) {
      return
    }
    const valorActual = Number(refs.input.value)

    if (!isNaN(valorActual) && valorActual > 0) {
      if (nuevoModo === "gramos") {
        refs.input.value = String(Math.round(valorActual * gramosBase * 10) / 10)
      } else {
        refs.input.value = String(Math.round((valorActual / gramosBase) * 100) / 100)
      }
    } else {
      refs.input.value = nuevoModo === "gramos" ? String(gramosBase) : "1"
    }

    modoActual = nuevoModo
    refrescar()
  }

  refs.btnPorcion.addEventListener("click", () => cambiarModo("porciones"))
  refs.btnGramos.addEventListener("click", () => cambiarModo("gramos"))
  refs.input.addEventListener("input", refrescar)

  return {
    cargar(titulo, base, modoInicial = "porciones", cantidadInicial = 1) {
      baseActual = base
      modoActual = modoInicial
      refs.titulo.textContent = titulo
      refs.baseTexto.textContent = `1 porción: ${base.basePorcion}`
      refs.input.value = String(cantidadInicial)
      refrescar()
    },
    limpiar() {
      baseActual = null
      modoActual = "porciones"
      refs.btnConfirmar.disabled = true
    },
    obtenerValores() {
      return {
        modoCantidad: modoActual,
        cantidad: Number(refs.input.value)
      }
    }
  }
}

const controlCantidadAgregar = crearControladorCantidad({
  titulo: agregarAlimentoTitulo,
  baseTexto: agregarAlimentoBase,
  btnPorcion: btnAgregarModoPorcion,
  btnGramos: btnAgregarModoGramos,
  input: inputAgregarCantidad,
  unidad: unidadAgregarCantidad,
  preview: previewAgregarMacros,
  nota: notaRefAgregar,
  btnConfirmar: btnConfirmarAgregarAlimento
})

const controlCantidadEditar = crearControladorCantidad({
  titulo: editarConsumoTitulo,
  baseTexto: editarConsumoBase,
  btnPorcion: btnEditarModoPorcion,
  btnGramos: btnEditarModoGramos,
  input: inputEditarCantidad,
  unidad: unidadEditarCantidad,
  preview: previewEditarMacros,
  nota: notaRefEditar,
  btnConfirmar: btnGuardarEditarConsumo
})

// ----- carga de pantallas -----
async function refrescarHome() {
  const hoy = obtenerFechaHoyLocal()
  if (fechaSeleccionada > hoy) {
    fechaSeleccionada = hoy
  }

  inputCalendario.max = hoy
  inputCalendario.value = fechaSeleccionada
  textoFechaActual.textContent = formatearFechaEtiqueta(fechaSeleccionada)
  btnDiaSiguiente.disabled = fechaSeleccionada >= hoy

  try {
    const token = getToken()
    const [resumen, semana] = await Promise.all([
      obtenerConsumosDia(fechaSeleccionada, token),
      obtenerSemana(fechaSeleccionada, hoy, token)
    ])

    resumenDiaActual = resumen
    mensaje(msgHome, "")

    renderBarraSemana(barraSemana, semana, fechaSeleccionada, async (nuevaFecha) => {
      fechaSeleccionada = nuevaFecha
      await refrescarHome()
    })

    renderDashboard(
      {
        caloriasConsumidas,
        caloriasObjetivo,
        caloriasRestantes,
        barraCaloriasFill,
        macroCarbosTexto,
        barraCarbosFill,
        macroProteinasTexto,
        barraProteinasFill,
        macroGrasasTexto,
        barraGrasasFill
      },
      resumen
    )

    renderConsumos(
      listaConsumos,
      contadorConsumos,
      resumen.consumos,
      (consumo) => {
        abrirModalEditarConsumo(consumo)
      },
      async (idConsumo) => {
        try {
          await borrarConsumo(idConsumo, getToken())
          await refrescarHome()
        } catch (error) {
          manejarErrorApi(error, msgHome)
        }
      }
    )
  } catch (error) {
    manejarErrorApi(error, msgHome)
  }
}

async function entrarAHome() {
  actualizarHeader()
  fechaSeleccionada = obtenerFechaHoyLocal()
  mostrarVista(vistaHome)
  await refrescarHome()
}

async function abrirMiPerfil() {
  mostrarVista(vistaPerfil)
  ocultar(editorUsernameWrap)
  mensaje(msgPerfil, "")

  try {
    const token = getToken()
    const [perfil, misAlimentos] = await Promise.all([
      obtenerMiPerfil(token),
      obtenerMisAlimentos(token)
    ])

    setUsuarioActual(perfil)
    actualizarHeader()
    pintarAvatar(perfilAvatarGrande, perfil.fotoPerfil, 56)
    perfilUsernameTexto.textContent = perfil.username
    perfilEmailTexto.textContent = perfil.email

    renderMisAlimentos(
      listaMisAlimentos,
      misAlimentos,
      async (alimento) => {
        try {
          await editarAlimento(alimento._id, { publico: !alimento.publico }, getToken())
          await abrirMiPerfil()
        } catch (error) {
          manejarErrorApi(error, msgPerfil)
        }
      },
      (alimento) => {
        abrirModalCrearAlimento("perfil", alimento)
      },
      async (idAlimento) => {
        try {
          await borrarAlimento(idAlimento, getToken())
          await abrirMiPerfil()
        } catch (error) {
          manejarErrorApi(error, msgPerfil)
        }
      }
    )
  } catch (error) {
    manejarErrorApi(error, msgPerfil)
  }
}

async function abrirPerfilPublico(idUsuario) {
  cerrarTodosLosModales()
  mostrarVista(vistaPerfilPublico)

  try {
    const datos = await obtenerPerfilPublico(idUsuario, getToken())
    pintarAvatar(publicoAvatarGrande, datos.usuario.fotoPerfil, 56)
    publicoUsernameTexto.textContent = `@${datos.usuario.username}`
    renderAlimentosPublicos(listaAlimentosPublicos, datos.alimentos)
  } catch (error) {
    manejarErrorApi(error, msgHome)
    mostrarVista(vistaHome)
  }
}

// ----- modal busqueda de alimentos -----
async function ejecutarBusquedaAlimentos() {
  const query = inputBuscarAlimento.value.trim()
  mensaje(msgBuscarAlimento, "")

  try {
    const datos = await buscarAlimentos(query, getToken())
    resultadosBusquedaActual = datos.resultados
    alimentoSeleccionado = null
    ocultar(panelCantidadAgregar)
    controlCantidadAgregar.limpiar()
    textoResultadosBusqueda.textContent = `Resultados de búsqueda (${datos.total})`

    if (datos.avisoApi && query !== "") {
      mensaje(msgBuscarAlimento, `FatSecret: ${datos.avisoApi}`)
    }

    renderResultadosBusqueda(
      listaResultadosAlimentos,
      resultadosBusquedaActual,
      null,
      async (item) => {
        alimentoSeleccionado = { ...item }
        porcionesFatSecretActual = []
        ocultar(wrapSelectPorcion)
        controlCantidadAgregar.cargar(
          alimentoSeleccionado.nombre,
          obtenerBaseDeAlimento(alimentoSeleccionado),
          "porciones",
          1
        )
        mostrar(panelCantidadAgregar)
        Array.from(listaResultadosAlimentos.children).forEach((el, idx) => {
          el.classList.toggle(
            "seleccionada",
            Boolean(resultadosBusquedaActual[idx] && resultadosBusquedaActual[idx].id === item.id)
          )
        })

        // Consultar medidas reales en gramos/porciones en FatSecret para este alimento
        if (item.origen === "fatsecret" && item.fatsecretId) {
          try {
            const detalle = await obtenerDetalleFatSecret(item.fatsecretId, getToken())
            if (!alimentoSeleccionado || alimentoSeleccionado.id !== item.id) {
              return
            }
            if (detalle.porciones && detalle.porciones.length > 0) {
              porcionesFatSecretActual = detalle.porciones
              selectPorcionFatSecret.innerHTML = ""
              detalle.porciones.forEach((p, indice) => {
                const opcion = document.createElement("option")
                opcion.value = String(indice)
                opcion.textContent = `${p.porcion} — ${p.calorias} kcal`
                selectPorcionFatSecret.appendChild(opcion)
              })

              if (detalle.porciones.length > 1) {
                mostrar(wrapSelectPorcion)
              }

              const elegida = detalle.porciones[0]
              alimentoSeleccionado.porcion = elegida.porcion
              alimentoSeleccionado.calorias = elegida.calorias
              alimentoSeleccionado.carbohidratos = elegida.carbohidratos
              alimentoSeleccionado.proteinas = elegida.proteinas
              alimentoSeleccionado.grasas = elegida.grasas
              controlCantidadAgregar.cargar(
                alimentoSeleccionado.nombre,
                obtenerBaseDeAlimento(alimentoSeleccionado),
                "porciones",
                1
              )
            }
          } catch (error) {
            // Si falla el detalle, mantiene el resumen obtenido en foods.search
          }
        }
      },
      abrirPerfilPublico
    )
  } catch (error) {
    manejarErrorApi(error, msgBuscarAlimento)
  }
}

async function abrirModalBuscarAlimento() {
  alimentoSeleccionado = null
  ocultar(panelCantidadAgregar)
  controlCantidadAgregar.limpiar()
  inputBuscarAlimento.value = ""
  mostrar(modalBuscarAlimento)
  inputBuscarAlimento.focus()
  await ejecutarBusquedaAlimentos()
}

function abrirModalEditarConsumo(consumo) {
  consumoEditando = consumo
  mensaje(msgEditarConsumo, "")
  controlCantidadEditar.cargar(
    consumo.nombre,
    obtenerBaseDeAlimento(consumo),
    consumo.modoCantidad || "porciones",
    consumo.cantidad || 1
  )
  mostrar(modalEditarConsumo)
  inputEditarCantidad.focus()
}

// ----- modal crear / editar alimento -----
function abrirModalCrearAlimento(origen, alimentoParaEditar = null) {
  origenCrearAlimento = origen
  mensaje(msgCrearAlimento, "")

  if (alimentoParaEditar) {
    idAlimentoEditando = alimentoParaEditar._id
    tituloModalCrearAlimento.textContent = "Editar alimento"
    alimentoNombre.value = alimentoParaEditar.nombre
    alimentoPorcion.value = alimentoParaEditar.porcion
    alimentoCalorias.value = alimentoParaEditar.calorias
    alimentoCarbos.value = alimentoParaEditar.carbohidratos
    alimentoProteinas.value = alimentoParaEditar.proteinas
    alimentoGrasas.value = alimentoParaEditar.grasas
    alimentoPublico.checked = alimentoParaEditar.publico
  } else {
    idAlimentoEditando = null
    tituloModalCrearAlimento.textContent = "Crear alimento"
    alimentoNombre.value = ""
    alimentoPorcion.value = ""
    alimentoCalorias.value = ""
    alimentoCarbos.value = ""
    alimentoProteinas.value = ""
    alimentoGrasas.value = ""
    alimentoPublico.checked = true
  }

  ocultar(modalBuscarAlimento)
  mostrar(modalCrearAlimento)
  alimentoNombre.focus()
}

// ----- modal cambiar objetivo -----
function actualizarPreviewObjetivo() {
  const cal = Number(inputObjetivoCalorias.value) || 0
  const pC = Number(sliderCarbos.value)
  const pP = Number(sliderProteinas.value)
  const pG = Number(sliderGrasas.value)

  const gC = Math.round((cal * (pC / 100)) / 4)
  const gP = Math.round((cal * (pP / 100)) / 4)
  const gG = Math.round((cal * (pG / 100)) / 9)

  infoSliderCarbos.textContent = `${pC}% · ${gC}g (${Math.round((cal * pC) / 100)} kcal)`
  infoSliderProteinas.textContent = `${pP}% · ${gP}g (${Math.round((cal * pP) / 100)} kcal)`
  infoSliderGrasas.textContent = `${pG}% · ${gG}g (${Math.round((cal * pG) / 100)} kcal)`

  const suma = pC + pP + pG
  estadoSumaMacros.className = "estado-suma-macros"

  if (suma === 100) {
    estadoSumaMacros.classList.add("estado-suma-ok")
    estadoSumaMacros.textContent = "Total: 100% ✓"
    btnGuardarObjetivo.disabled = cal <= 0
  } else if (suma < 100) {
    estadoSumaMacros.classList.add("estado-suma-error")
    estadoSumaMacros.textContent = `Total: ${suma}% — Falta ajustar ${100 - suma}% para llegar al 100%`
    btnGuardarObjetivo.disabled = true
  } else {
    estadoSumaMacros.classList.add("estado-suma-error")
    estadoSumaMacros.textContent = `Total: ${suma}% — Se pasó del 100% (sobran ${suma - 100}%)`
    btnGuardarObjetivo.disabled = true
  }
}

function abrirModalCambiarObjetivo() {
  const hoy = obtenerFechaHoyLocal()
  const obj = resumenDiaActual ? resumenDiaActual.objetivo : null

  inputObjetivoCalorias.value = obj ? obj.calorias : 2000
  sliderCarbos.value = obj ? obj.porcentajeCarbos : 60
  sliderProteinas.value = obj ? obj.porcentajeProteinas : 15
  sliderGrasas.value = obj ? obj.porcentajeGrasas : 25

  if (fechaSeleccionada === hoy) {
    alcanceObjetivoTexto.textContent =
      "Este objetivo se aplicará a hoy y a los días siguientes."
  } else {
    alcanceObjetivoTexto.textContent =
      `Este objetivo se aplicará únicamente para el ${formatearFechaEtiqueta(fechaSeleccionada)}.`
  }

  mensaje(msgObjetivo, "")
  actualizarPreviewObjetivo()
  mostrar(modalCambiarObjetivo)
}

// ----- helpers de password -----
function configurarToggleOjo(boton, input) {
  boton.addEventListener("click", () => {
    const ocultando = input.type === "password"
    input.type = ocultando ? "text" : "password"
    const img = boton.querySelector("img")
    img.src = ocultando ? "./iconos/icon_openeye.svg" : "./iconos/icon_closedeye.svg"
  })
}

configurarToggleOjo(btnToggleLoginPass, loginPassword)
configurarToggleOjo(btnToggleRegPass, regPassword)
configurarToggleOjo(btnToggleRegRepPass, regRepetirPassword)

// ----- listeners de auth -----
btnIrARegistro.addEventListener("click", () => {
  mensaje(msgLogin, "")
  mensaje(msgRegistro, "")
  pintarPlaceholderRegistro(previewFotoRegistro, fotoRegistroBase64)
  mostrarVista(vistaRegistro)
})

btnIrALogin.addEventListener("click", () => {
  mensaje(msgLogin, "")
  mensaje(msgRegistro, "")
  mostrarVista(vistaLogin)
})

btnElegirFotoRegistro.addEventListener("click", () => {
  inputFotoRegistro.click()
})

inputFotoRegistro.addEventListener("change", async () => {
  const archivo = inputFotoRegistro.files[0]
  if (!archivo) {
    return
  }
  try {
    fotoRegistroBase64 = await redimensionarImagenArchivo(archivo)
    pintarPlaceholderRegistro(previewFotoRegistro, fotoRegistroBase64)
    mensaje(msgRegistro, "")
  } catch (error) {
    mensaje(msgRegistro, error.message)
  }
})

async function enviarLogin() {
  const email = loginEmail.value.trim()
  const password = loginPassword.value
  if (!email || !password) {
    mensaje(msgLogin, "Completá tu email y contraseña")
    return
  }

  try {
    mensaje(msgLogin, "Ingresando...", true)
    await login(email, password)
    loginPassword.value = ""
    mensaje(msgLogin, "")
    await entrarAHome()
  } catch (error) {
    mensaje(msgLogin, error.message)
  }
}

btnLogin.addEventListener("click", enviarLogin)
loginPassword.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    enviarLogin()
  }
})

async function enviarRegistro() {
  const username = regUsername.value.trim()
  const email = regEmail.value.trim()
  const password = regPassword.value
  const repetirPassword = regRepetirPassword.value

  if (!username || !email || !password || !repetirPassword) {
    mensaje(msgRegistro, "Completá todos los campos")
    return
  }
  if (password !== repetirPassword) {
    mensaje(msgRegistro, "Las contraseñas no coinciden")
    return
  }

  try {
    mensaje(msgRegistro, "Creando cuenta...", true)
    await registrar({
      username: username,
      email: email,
      password: password,
      repetirPassword: repetirPassword,
      fotoPerfil: fotoRegistroBase64
    })
    regPassword.value = ""
    regRepetirPassword.value = ""
    fotoRegistroBase64 = ""
    mensaje(msgRegistro, "")
    await entrarAHome()
  } catch (error) {
    mensaje(msgRegistro, error.message)
  }
}

btnRegistrar.addEventListener("click", enviarRegistro)
regRepetirPassword.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    enviarRegistro()
  }
})

btnLogout.addEventListener("click", () => {
  cerrarSesion()
  cerrarTodosLosModales()
  actualizarHeader()
  mostrarVista(vistaLogin)
})

// ----- listeners de navegacion -----
btnLogoHome.addEventListener("click", async () => {
  if (estaLogueado()) {
    cerrarTodosLosModales()
    mostrarVista(vistaHome)
    await refrescarHome()
  }
})

btnAvatarHeader.addEventListener("click", async () => {
  if (estaLogueado()) {
    cerrarTodosLosModales()
    await abrirMiPerfil()
  }
})

btnVolverDesdePerfil.addEventListener("click", async () => {
  mostrarVista(vistaHome)
  await refrescarHome()
})

btnVolverDesdePublico.addEventListener("click", async () => {
  mostrarVista(vistaHome)
  await refrescarHome()
})

// ----- listeners de fecha en Home -----
btnDiaAnterior.addEventListener("click", async () => {
  fechaSeleccionada = sumarDiasFecha(fechaSeleccionada, -1)
  await refrescarHome()
})

btnDiaSiguiente.addEventListener("click", async () => {
  const hoy = obtenerFechaHoyLocal()
  const siguiente = sumarDiasFecha(fechaSeleccionada, 1)
  if (siguiente <= hoy) {
    fechaSeleccionada = siguiente
    await refrescarHome()
  }
})

btnAbrirCalendario.addEventListener("click", () => {
  if (inputCalendario.showPicker) {
    try {
      inputCalendario.showPicker()
    } catch (error) {
      inputCalendario.focus()
    }
  } else {
    inputCalendario.focus()
  }
})

inputCalendario.addEventListener("click", () => {
  if (inputCalendario.showPicker) {
    try {
      inputCalendario.showPicker()
    } catch (error) {
      // Fallback al comportamiento nativo del navegador
    }
  }
})

inputCalendario.addEventListener("change", async () => {
  const hoy = obtenerFechaHoyLocal()
  const elegida = inputCalendario.value
  if (!elegida || elegida > hoy) {
    return
  }
  fechaSeleccionada = elegida
  await refrescarHome()
})

// ----- listeners de modal buscar y agregar alimento -----
btnAbrirBuscarAlimento.addEventListener("click", abrirModalBuscarAlimento)

selectPorcionFatSecret.addEventListener("change", () => {
  const indice = Number(selectPorcionFatSecret.value)
  const elegida = porcionesFatSecretActual[indice]
  if (!alimentoSeleccionado || !elegida) {
    return
  }
  alimentoSeleccionado.porcion = elegida.porcion
  alimentoSeleccionado.calorias = elegida.calorias
  alimentoSeleccionado.carbohidratos = elegida.carbohidratos
  alimentoSeleccionado.proteinas = elegida.proteinas
  alimentoSeleccionado.grasas = elegida.grasas
  controlCantidadAgregar.cargar(
    alimentoSeleccionado.nombre,
    obtenerBaseDeAlimento(alimentoSeleccionado),
    "porciones",
    1
  )
})

inputBuscarAlimento.addEventListener("input", () => {
  clearTimeout(timerBusqueda)
  timerBusqueda = setTimeout(ejecutarBusquedaAlimentos, 350)
})

inputBuscarAlimento.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    clearTimeout(timerBusqueda)
    ejecutarBusquedaAlimentos()
  }
})

btnConfirmarAgregarAlimento.addEventListener("click", async () => {
  if (!alimentoSeleccionado) {
    return
  }
  const { modoCantidad, cantidad } = controlCantidadAgregar.obtenerValores()
  if (isNaN(cantidad) || cantidad <= 0) {
    mensaje(msgBuscarAlimento, "Ingresá una cantidad mayor a 0")
    return
  }

  try {
    await agregarConsumo(
      {
        fecha: fechaSeleccionada,
        hoy: obtenerFechaHoyLocal(),
        nombre: alimentoSeleccionado.nombre,
        porcion: alimentoSeleccionado.porcion,
        calorias: alimentoSeleccionado.calorias,
        carbohidratos: alimentoSeleccionado.carbohidratos,
        proteinas: alimentoSeleccionado.proteinas,
        grasas: alimentoSeleccionado.grasas,
        modoCantidad: modoCantidad,
        cantidad: cantidad,
        origen: alimentoSeleccionado.origen,
        alimentoId: alimentoSeleccionado.alimentoId || null,
        fatsecretId: alimentoSeleccionado.fatsecretId || ""
      },
      getToken()
    )
    ocultar(modalBuscarAlimento)
    await refrescarHome()
  } catch (error) {
    manejarErrorApi(error, msgBuscarAlimento)
  }
})

btnGuardarEditarConsumo.addEventListener("click", async () => {
  if (!consumoEditando) {
    return
  }
  const { modoCantidad, cantidad } = controlCantidadEditar.obtenerValores()
  if (isNaN(cantidad) || cantidad <= 0) {
    mensaje(msgEditarConsumo, "Ingresá una cantidad mayor a 0")
    return
  }

  try {
    await editarConsumo(consumoEditando._id, { modoCantidad, cantidad }, getToken())
    consumoEditando = null
    ocultar(modalEditarConsumo)
    await refrescarHome()
  } catch (error) {
    manejarErrorApi(error, msgEditarConsumo)
  }
})

btnCancelarEditarConsumo.addEventListener("click", () => {
  consumoEditando = null
  ocultar(modalEditarConsumo)
})

btnIrACrearAlimento.addEventListener("click", () => {
  abrirModalCrearAlimento("busqueda")
})

// ----- listeners de modal crear / editar alimento -----
btnCrearAlimentoDesdePerfil.addEventListener("click", () => {
  abrirModalCrearAlimento("perfil")
})

btnGuardarAlimento.addEventListener("click", async () => {
  const payload = {
    nombre: alimentoNombre.value.trim(),
    porcion: alimentoPorcion.value.trim(),
    calorias: Number(alimentoCalorias.value),
    carbohidratos: Number(alimentoCarbos.value || 0),
    proteinas: Number(alimentoProteinas.value || 0),
    grasas: Number(alimentoGrasas.value || 0),
    publico: alimentoPublico.checked
  }

  if (!payload.nombre || !payload.porcion || alimentoCalorias.value === "") {
    mensaje(msgCrearAlimento, "Completá el título, la porción y las calorías")
    return
  }

  try {
    if (idAlimentoEditando) {
      await editarAlimento(idAlimentoEditando, payload, getToken())
    } else {
      await crearAlimento(payload, getToken())
    }

    ocultar(modalCrearAlimento)
    if (origenCrearAlimento === "perfil") {
      await abrirMiPerfil()
    } else {
      await abrirModalBuscarAlimento()
    }
  } catch (error) {
    manejarErrorApi(error, msgCrearAlimento)
  }
})

btnCancelarCrearAlimento.addEventListener("click", () => {
  ocultar(modalCrearAlimento)
  if (origenCrearAlimento === "busqueda") {
    mostrar(modalBuscarAlimento)
  }
})

// ----- listeners de modal cambiar objetivo -----
btnCambiarObjetivo.addEventListener("click", abrirModalCambiarObjetivo)

inputObjetivoCalorias.addEventListener("input", actualizarPreviewObjetivo)
sliderCarbos.addEventListener("input", actualizarPreviewObjetivo)
sliderProteinas.addEventListener("input", actualizarPreviewObjetivo)
sliderGrasas.addEventListener("input", actualizarPreviewObjetivo)

btnRestaurarOMS.addEventListener("click", () => {
  sliderCarbos.value = 60
  sliderProteinas.value = 15
  sliderGrasas.value = 25
  actualizarPreviewObjetivo()
})

btnGuardarObjetivo.addEventListener("click", async () => {
  try {
    await guardarObjetivo(
      {
        fecha: fechaSeleccionada,
        hoy: obtenerFechaHoyLocal(),
        calorias: Number(inputObjetivoCalorias.value),
        porcentajeCarbos: Number(sliderCarbos.value),
        porcentajeProteinas: Number(sliderProteinas.value),
        porcentajeGrasas: Number(sliderGrasas.value)
      },
      getToken()
    )
    ocultar(modalCambiarObjetivo)
    await refrescarHome()
  } catch (error) {
    manejarErrorApi(error, msgObjetivo)
  }
})

btnCancelarObjetivo.addEventListener("click", () => {
  ocultar(modalCambiarObjetivo)
})

// ----- listeners de Mi Perfil -----
btnEditarUsername.addEventListener("click", () => {
  inputNuevoUsername.value = perfilUsernameTexto.textContent
  mostrar(editorUsernameWrap)
  inputNuevoUsername.focus()
})

btnCancelarUsername.addEventListener("click", () => {
  ocultar(editorUsernameWrap)
})

btnGuardarUsername.addEventListener("click", async () => {
  const nuevo = inputNuevoUsername.value.trim()
  if (!nuevo || nuevo.length < 3) {
    mensaje(msgPerfil, "El username debe tener al menos 3 caracteres")
    return
  }

  try {
    const actualizado = await actualizarMiPerfil({ username: nuevo }, getToken())
    setUsuarioActual(actualizado)
    perfilUsernameTexto.textContent = actualizado.username
    ocultar(editorUsernameWrap)
    mensaje(msgPerfil, "Username actualizado", true)
  } catch (error) {
    manejarErrorApi(error, msgPerfil)
  }
})

btnCambiarFoto.addEventListener("click", () => {
  inputFotoPerfil.click()
})

inputFotoPerfil.addEventListener("change", async () => {
  const archivo = inputFotoPerfil.files[0]
  if (!archivo) {
    return
  }

  try {
    const fotoBase64 = await redimensionarImagenArchivo(archivo)
    const actualizado = await actualizarMiPerfil({ fotoPerfil: fotoBase64 }, getToken())
    setUsuarioActual(actualizado)
    actualizarHeader()
    pintarAvatar(perfilAvatarGrande, actualizado.fotoPerfil, 56)
    mensaje(msgPerfil, "Foto actualizada", true)
  } catch (error) {
    manejarErrorApi(error, msgPerfil)
  }
})

// ----- cierre de modales con click afuera o Escape -----
;[modalBuscarAlimento, modalEditarConsumo, modalCrearAlimento, modalCambiarObjetivo].forEach((modal) => {
  modal.addEventListener("click", (evento) => {
    if (evento.target === modal) {
      ocultar(modal)
    }
  })
})

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") {
    cerrarTodosLosModales()
  }
})

// ----- arranque de la app -----
async function iniciar() {
  pintarPlaceholderRegistro(previewFotoRegistro, "")
  actualizarHeader()

  if (estaLogueado()) {
    try {
      const perfil = await obtenerMiPerfil(getToken())
      setUsuarioActual(perfil)
      await entrarAHome()
      return
    } catch (error) {
      cerrarSesion()
      actualizarHeader()
    }
  }

  mostrarVista(vistaLogin)
}

iniciar()
