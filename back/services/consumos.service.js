import { ORIGENES } from "../models/consumo.js"
import {
  actualizar,
  buscarPorId,
  buscarPorUsuarioYFecha,
  buscarPorUsuarioYRangoFechas,
  eliminar,
  guardar
} from "../repositories/consumos.repository.js"
import {
  obtenerObjetivoDeFecha,
  obtenerTodosObjetivosUsuario,
  resolverObjetivoDesdeLista
} from "./objetivos.service.js"
import { errorCon } from "../utils/errores.js"
import { diasDeLaSemana, esFechaValida, fechaHoyServidor } from "../utils/fechas.js"
import { calcularConsumoEscalado, MODOS_CANTIDAD } from "../utils/porciones.js"

const MARGEN_CALORIAS = 100

function calcularTotales(consumos) {
  return consumos.reduce(
    (acum, item) => ({
      calorias: Math.round(acum.calorias + item.calorias),
      carbohidratos: Math.round((acum.carbohidratos + item.carbohidratos) * 10) / 10,
      proteinas: Math.round((acum.proteinas + item.proteinas) * 10) / 10,
      grasas: Math.round((acum.grasas + item.grasas) * 10) / 10
    }),
    { calorias: 0, carbohidratos: 0, proteinas: 0, grasas: 0 }
  )
}

function validarCantidadYModo(datos) {
  const modoCantidad = datos.modoCantidad || "porciones"
  const cantidad = datos.cantidad !== undefined ? Number(datos.cantidad) : 1

  if (!MODOS_CANTIDAD.includes(modoCantidad)) {
    throw errorCon(400, "El modo de cantidad tiene que ser porciones o gramos")
  }
  if (isNaN(cantidad) || cantidad <= 0) {
    throw errorCon(400, "La cantidad consumida tiene que ser mayor a 0")
  }

  return { modoCantidad, cantidad }
}

function validarConsumo(datos, hoy) {
  const fecha = datos.fecha
  if (!esFechaValida(fecha)) {
    throw errorCon(400, "La fecha del consumo no es válida")
  }
  if (fecha > hoy) {
    throw errorCon(400, "No podés registrar alimentos en días posteriores a hoy")
  }

  const nombre = typeof datos.nombre === "string" ? datos.nombre.trim() : ""
  const basePorcion = typeof datos.porcion === "string" ? datos.porcion.trim() : ""
  const baseCalorias = Number(datos.calorias)
  const baseCarbohidratos = Number(datos.carbohidratos)
  const baseProteinas = Number(datos.proteinas)
  const baseGrasas = Number(datos.grasas)
  const origen = datos.origen || "fatsecret"

  if (!nombre || !basePorcion) {
    throw errorCon(400, "Faltan datos del alimento (nombre y porción)")
  }
  if (
    isNaN(baseCalorias) || baseCalorias < 0 ||
    isNaN(baseCarbohidratos) || baseCarbohidratos < 0 ||
    isNaN(baseProteinas) || baseProteinas < 0 ||
    isNaN(baseGrasas) || baseGrasas < 0
  ) {
    throw errorCon(400, "Las calorías y macros tienen que ser números válidos")
  }
  if (!ORIGENES.includes(origen)) {
    throw errorCon(400, "El origen del alimento no es válido")
  }

  const { modoCantidad, cantidad } = validarCantidadYModo(datos)
  const base = {
    basePorcion: basePorcion,
    baseCalorias: Math.round(baseCalorias),
    baseCarbohidratos: Math.round(baseCarbohidratos * 10) / 10,
    baseProteinas: Math.round(baseProteinas * 10) / 10,
    baseGrasas: Math.round(baseGrasas * 10) / 10
  }
  const escalado = calcularConsumoEscalado(base, modoCantidad, cantidad)
  if (!escalado) {
    throw errorCon(400, "Este alimento no tiene equivalencia en gramos; elegí modo porciones")
  }

  return {
    fecha: fecha,
    nombre: nombre,
    ...base,
    ...escalado,
    modoCantidad: modoCantidad,
    cantidad: cantidad,
    origen: origen,
    alimentoId: datos.alimentoId || null,
    fatsecretId: datos.fatsecretId ? String(datos.fatsecretId) : ""
  }
}

export async function obtenerResumenDia(usuarioId, fecha) {
  const fechaConsulta = esFechaValida(fecha) ? fecha : fechaHoyServidor()
  const [consumos, objetivo] = await Promise.all([
    buscarPorUsuarioYFecha(usuarioId, fechaConsulta),
    obtenerObjetivoDeFecha(usuarioId, fechaConsulta)
  ])

  const totales = calcularTotales(consumos)

  return {
    fecha: fechaConsulta,
    consumos: consumos,
    totales: totales,
    objetivo: objetivo
  }
}

export async function obtenerSemana(usuarioId, fecha, hoyParam) {
  const hoy = esFechaValida(hoyParam) ? hoyParam : fechaHoyServidor()
  const fechaBase = esFechaValida(fecha) ? fecha : hoy
  const dias = diasDeLaSemana(fechaBase)

  const [consumosSemana, objetivosUsuario] = await Promise.all([
    buscarPorUsuarioYRangoFechas(usuarioId, dias[0].fecha, dias[6].fecha),
    obtenerTodosObjetivosUsuario(usuarioId)
  ])

  return dias.map((dia) => {
    if (dia.fecha > hoy) {
      return {
        letra: dia.letra,
        fecha: dia.fecha,
        estado: "futuro",
        calorias: 0
      }
    }

    const delDia = consumosSemana.filter((c) => c.fecha === dia.fecha)
    if (delDia.length === 0) {
      return {
        letra: dia.letra,
        fecha: dia.fecha,
        estado: "vacio",
        calorias: 0
      }
    }

    const totalCalorias = delDia.reduce((acc, c) => acc + c.calorias, 0)
    const objetivoDia = resolverObjetivoDesdeLista(objetivosUsuario, dia.fecha)
    const cumplido = Math.abs(totalCalorias - objetivoDia.calorias) <= MARGEN_CALORIAS

    return {
      letra: dia.letra,
      fecha: dia.fecha,
      estado: cumplido ? "cumplido" : "no_cumplido",
      calorias: Math.round(totalCalorias)
    }
  })
}

export async function agregarConsumo(usuarioId, datos) {
  const hoy = esFechaValida(datos.hoy) ? datos.hoy : fechaHoyServidor()
  const limpios = validarConsumo(datos, hoy)
  limpios.usuario = usuarioId
  return await guardar(limpios)
}

export async function editarConsumo(id, usuarioId, datos) {
  const existente = await buscarPorId(id)
  if (!existente) {
    throw errorCon(404, "No existe un consumo con id " + id)
  }
  if (existente.usuario.toString() !== usuarioId) {
    throw errorCon(403, "Ese consumo no es tuyo")
  }

  const { modoCantidad, cantidad } = validarCantidadYModo(datos)
  const base = {
    basePorcion: existente.basePorcion || existente.porcion,
    baseCalorias: existente.basePorcion ? existente.baseCalorias : existente.calorias,
    baseCarbohidratos:
      existente.basePorcion ? existente.baseCarbohidratos : existente.carbohidratos,
    baseProteinas:
      existente.basePorcion ? existente.baseProteinas : existente.proteinas,
    baseGrasas:
      existente.basePorcion ? existente.baseGrasas : existente.grasas
  }
  const escalado = calcularConsumoEscalado(base, modoCantidad, cantidad)
  if (!escalado) {
    throw errorCon(400, "Este alimento no tiene equivalencia en gramos; elegí modo porciones")
  }

  return await actualizar(id, {
    ...base,
    ...escalado,
    modoCantidad: modoCantidad,
    cantidad: cantidad
  })
}

export async function borrarConsumo(id, usuarioId) {
  const existente = await buscarPorId(id)
  if (!existente) {
    throw errorCon(404, "No existe un consumo con id " + id)
  }
  if (existente.usuario.toString() !== usuarioId) {
    throw errorCon(403, "Ese consumo no es tuyo")
  }
  return await eliminar(id)
}
