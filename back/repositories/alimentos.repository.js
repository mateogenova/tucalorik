import mongoose from "mongoose"
import { Alimento } from "../models/alimento.js"

function idValido(id) {
  return mongoose.isValidObjectId(id)
}

function escaparRegex(texto) {
  return texto.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

export async function buscarPublicosOPropios(texto, usuarioId) {
  const filtro = {
    $or: [{ publico: true }, { usuario: usuarioId }]
  }

  if (texto) {
    filtro.nombre = { $regex: escaparRegex(texto), $options: "i" }
  }

  return await Alimento.find(filtro)
    .populate("usuario", "username fotoPerfil")
    .sort({ fechaDeCreacion: -1 })
    .limit(30)
}

export async function buscarPorUsuario(usuarioId) {
  return await Alimento.find({ usuario: usuarioId }).sort({ fechaDeCreacion: -1 })
}

export async function buscarPublicosDeUsuario(usuarioId) {
  if (!idValido(usuarioId)) {
    return []
  }
  return await Alimento.find({ usuario: usuarioId, publico: true }).sort({ fechaDeCreacion: -1 })
}

export async function buscarPorId(id) {
  if (!idValido(id)) {
    return null
  }
  return await Alimento.findById(id)
}

export async function guardar(datos) {
  const nuevo = new Alimento(datos)
  return await nuevo.save()
}

export async function actualizar(id, datos) {
  if (!idValido(id)) {
    return null
  }
  return await Alimento.findByIdAndUpdate(id, datos, { new: true })
}

export async function eliminar(id) {
  if (!idValido(id)) {
    return null
  }
  return await Alimento.findByIdAndDelete(id)
}
