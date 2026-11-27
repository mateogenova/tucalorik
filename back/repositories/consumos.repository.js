import mongoose from "mongoose"
import { Consumo } from "../models/consumo.js"

function idValido(id) {
  return mongoose.isValidObjectId(id)
}

export async function buscarPorUsuarioYFecha(usuarioId, fecha) {
  return await Consumo.find({ usuario: usuarioId, fecha: fecha }).sort({ fechaDeCreacion: 1 })
}

export async function buscarPorUsuarioYRangoFechas(usuarioId, fechaInicio, fechaFin) {
  return await Consumo.find({
    usuario: usuarioId,
    fecha: { $gte: fechaInicio, $lte: fechaFin }
  })
}

export async function buscarPorId(id) {
  if (!idValido(id)) {
    return null
  }
  return await Consumo.findById(id)
}

export async function guardar(datos) {
  const nuevo = new Consumo(datos)
  return await nuevo.save()
}

export async function actualizar(id, datos) {
  if (!idValido(id)) {
    return null
  }
  return await Consumo.findByIdAndUpdate(id, datos, { new: true })
}

export async function eliminar(id) {
  if (!idValido(id)) {
    return null
  }
  return await Consumo.findByIdAndDelete(id)
}
