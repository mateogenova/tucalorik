import {
  buscarObjetivoDeFecha,
  buscarObjetivosUsuario,
  eliminarObjetivoDiaExacto,
  guardarOActualizarObjetivo
} from "../repositories/objetivos.repository.js"
import { errorCon } from "../utils/errores.js"
import { esFechaValida, fechaHoyServidor } from "../utils/fechas.js"

const OBJETIVO_POR_DEFECTO = {
  calorias: 2000,
  porcentajeCarbos: 60,
  porcentajeProteinas: 15,
  porcentajeGrasas: 25
}

export function formatearObjetivo(objetivoDoc) {
  const base = objetivoDoc || OBJETIVO_POR_DEFECTO
  const calorias = base.calorias
  const pCarbos = base.porcentajeCarbos
  const pProt = base.porcentajeProteinas
  const pGrasas = base.porcentajeGrasas

  return {
    calorias: calorias,
    porcentajeCarbos: pCarbos,
    porcentajeProteinas: pProt,
    porcentajeGrasas: pGrasas,
    gramosCarbos: Math.round((calorias * (pCarbos / 100)) / 4),
    gramosProteinas: Math.round((calorias * (pProt / 100)) / 4),
    gramosGrasas: Math.round((calorias * (pGrasas / 100)) / 9)
  }
}

export function resolverObjetivoDesdeLista(objetivosUsuario, fecha) {
  const puntual = objetivosUsuario.find((o) => o.soloEseDia === true && o.fecha === fecha)
  if (puntual) {
    return formatearObjetivo(puntual)
  }

  // Buscar el objetivo general mas reciente cuya fecha efectiva sea <= fecha consultada
  const general = objetivosUsuario
    .filter((o) => o.soloEseDia === false && o.fecha <= fecha)
    .sort((a, b) => (a.fecha < b.fecha ? 1 : -1))[0]

  return formatearObjetivo(general)
}

export async function obtenerObjetivoDeFecha(usuarioId, fecha) {
  const fechaConsulta = esFechaValida(fecha) ? fecha : fechaHoyServidor()
  const doc = await buscarObjetivoDeFecha(usuarioId, fechaConsulta)
  return formatearObjetivo(doc)
}

export async function obtenerTodosObjetivosUsuario(usuarioId) {
  return await buscarObjetivosUsuario(usuarioId)
}

export async function actualizarObjetivo(usuarioId, datos) {
  const fecha = datos.fecha
  const hoy = esFechaValida(datos.hoy) ? datos.hoy : fechaHoyServidor()

  if (!esFechaValida(fecha)) {
    throw errorCon(400, "La fecha indicada no es válida")
  }
  if (fecha > hoy) {
    throw errorCon(400, "No podés modificar objetivos de días futuros")
  }

  const calorias = Number(datos.calorias)
  const pCarbos = Number(datos.porcentajeCarbos)
  const pProt = Number(datos.porcentajeProteinas)
  const pGrasas = Number(datos.porcentajeGrasas)

  if (isNaN(calorias) || calorias <= 0) {
    throw errorCon(400, "El objetivo calórico tiene que ser mayor a 0")
  }
  if (
    isNaN(pCarbos) || pCarbos < 0 || pCarbos > 100 ||
    isNaN(pProt) || pProt < 0 || pProt > 100 ||
    isNaN(pGrasas) || pGrasas < 0 || pGrasas > 100
  ) {
    throw errorCon(400, "Los porcentajes de macros tienen que estar entre 0 y 100")
  }

  const suma = Math.round((pCarbos + pProt + pGrasas) * 100) / 100
  if (suma !== 100) {
    throw errorCon(
      400,
      `La suma de los porcentajes debe ser exactamente 100% (actualmente es ${suma}%)`
    )
  }

  const carga = {
    usuario: usuarioId,
    fecha: fecha,
    calorias: Math.round(calorias),
    porcentajeCarbos: Math.round(pCarbos),
    porcentajeProteinas: Math.round(pProt),
    porcentajeGrasas: Math.round(pGrasas)
  }

  // Si estamos en "Hoy", rige desde hoy y hacia adelante. Si es un dia pasado, solo ese dia.
  if (fecha === hoy) {
    await eliminarObjetivoDiaExacto(usuarioId, fecha)
    const guardado = await guardarOActualizarObjetivo(
      { usuario: usuarioId, fecha: fecha, soloEseDia: false },
      { ...carga, soloEseDia: false }
    )
    return formatearObjetivo(guardado)
  }

  const guardado = await guardarOActualizarObjetivo(
    { usuario: usuarioId, fecha: fecha, soloEseDia: true },
    { ...carga, soloEseDia: true }
  )
  return formatearObjetivo(guardado)
}
