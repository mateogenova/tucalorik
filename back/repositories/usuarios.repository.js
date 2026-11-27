import mongoose from "mongoose"
import { Usuario } from "../models/usuario.js"

function idValido(id) {
  return mongoose.isValidObjectId(id)
}

function escaparRegex(texto) {
  return texto.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

export async function buscarPorEmail(email) {
  return await Usuario.findOne({ email: email })
}

export async function buscarPorUsername(username) {
  return await Usuario.findOne({
    username: { $regex: new RegExp("^" + escaparRegex(username) + "$", "i") }
  })
}

export async function buscarPorId(id) {
  if (!idValido(id)) {
    return null
  }
  return await Usuario.findById(id)
}

export async function guardar(datos) {
  const nuevo = new Usuario(datos)
  return await nuevo.save()
}

export async function actualizar(id, datos) {
  if (!idValido(id)) {
    return null
  }
  return await Usuario.findByIdAndUpdate(id, datos, { new: true })
}
