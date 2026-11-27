import { Objetivo } from "../models/objetivo.js"

export async function buscarObjetivoDeFecha(usuarioId, fecha) {
  const puntual = await Objetivo.findOne({
    usuario: usuarioId,
    fecha: fecha,
    soloEseDia: true
  })

  if (puntual) {
    return puntual
  }

  return await Objetivo.findOne({
    usuario: usuarioId,
    soloEseDia: false,
    fecha: { $lte: fecha }
  }).sort({ fecha: -1 })
}

export async function buscarObjetivosUsuario(usuarioId) {
  return await Objetivo.find({ usuario: usuarioId }).sort({ fecha: -1 })
}

export async function guardarOActualizarObjetivo(filtro, datos) {
  return await Objetivo.findOneAndUpdate(filtro, datos, { new: true, upsert: true })
}

export async function eliminarObjetivoDiaExacto(usuarioId, fecha) {
  return await Objetivo.findOneAndDelete({
    usuario: usuarioId,
    fecha: fecha,
    soloEseDia: true
  })
}
