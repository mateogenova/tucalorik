import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import {
  actualizar,
  buscarPorEmail,
  buscarPorId,
  buscarPorUsername,
  guardar
} from "../repositories/usuarios.repository.js"
import { buscarPublicosDeUsuario } from "../repositories/alimentos.repository.js"
import { guardarOActualizarObjetivo } from "../repositories/objetivos.repository.js"
import { errorCon } from "../utils/errores.js"

function sinPassword(usuario) {
  return {
    _id: usuario._id,
    username: usuario.username,
    email: usuario.email,
    fotoPerfil: usuario.fotoPerfil || "",
    fechaDeCreacion: usuario.fechaDeCreacion
  }
}

function validarFotoPerfil(foto) {
  if (foto === undefined || foto === null || foto === "") {
    return ""
  }
  if (typeof foto !== "string" || !foto.startsWith("data:image/")) {
    throw errorCon(400, "La foto de perfil debe ser una imagen válida")
  }
  if (foto.length > 900000) {
    throw errorCon(400, "La imagen es demasiado pesada, probá con otra más liviana")
  }
  return foto
}

function crearToken(usuarioId) {
  return jwt.sign({ id: usuarioId }, process.env.JWT_SECRET, { expiresIn: "7d" })
}

async function chequearEmailLibre(email) {
  const existente = await buscarPorEmail(email)
  if (existente) {
    throw errorCon(409, "Ya existe una cuenta con el email " + email)
  }
}

async function chequearUsernameLibre(username, idQueEstoyEditando) {
  const existente = await buscarPorUsername(username)
  if (!existente) {
    return
  }
  if (idQueEstoyEditando && existente._id.toString() === idQueEstoyEditando) {
    return
  }
  throw errorCon(409, "Ese nombre de usuario ya está en uso")
}

export async function registrarUsuario(datos) {
  const username = typeof datos.username === "string" ? datos.username.trim() : ""
  const email = typeof datos.email === "string" ? datos.email.trim().toLowerCase() : ""
  const password = typeof datos.password === "string" ? datos.password : ""
  const repetirPassword =
    typeof datos.repetirPassword === "string" ? datos.repetirPassword : ""
  const fotoPerfil = validarFotoPerfil(datos.fotoPerfil)

  if (!username || username.length < 3) {
    throw errorCon(400, "El username tiene que tener al menos 3 caracteres")
  }
  if (!email || !email.includes("@")) {
    throw errorCon(400, "Ingresá un email válido")
  }
  if (!password || password.length < 6) {
    throw errorCon(400, "La contraseña tiene que tener al menos 6 caracteres")
  }
  if (datos.repetirPassword !== undefined && password !== repetirPassword) {
    throw errorCon(400, "Las contraseñas no coinciden")
  }

  await chequearEmailLibre(email)
  await chequearUsernameLibre(username)

  const hash = await bcrypt.hash(password, 10)
  const guardado = await guardar({
    username: username,
    email: email,
    password: hash,
    fotoPerfil: fotoPerfil
  })

  // Objetivo inicial OMS por defecto guardado en MongoDB al crear la cuenta
  await guardarOActualizarObjetivo(
    { usuario: guardado._id, fecha: "1970-01-01", soloEseDia: false },
    {
      usuario: guardado._id,
      fecha: "1970-01-01",
      soloEseDia: false,
      calorias: 2000,
      porcentajeCarbos: 60,
      porcentajeProteinas: 15,
      porcentajeGrasas: 25
    }
  )

  const token = crearToken(guardado._id)
  return {
    token: token,
    usuario: sinPassword(guardado)
  }
}

export async function loginUsuario(datos) {
  const email = typeof datos.email === "string" ? datos.email.trim().toLowerCase() : ""
  const password = typeof datos.password === "string" ? datos.password : ""

  if (!email || !password) {
    throw errorCon(400, "Completá email y contraseña")
  }

  const usuario = await buscarPorEmail(email)
  if (!usuario) {
    throw errorCon(401, "Email o contraseña incorrectos")
  }

  const coincide = await bcrypt.compare(password, usuario.password)
  if (!coincide) {
    throw errorCon(401, "Email o contraseña incorrectos")
  }

  const token = crearToken(usuario._id)
  return {
    token: token,
    usuario: sinPassword(usuario)
  }
}

export async function obtenerMiPerfil(usuarioId) {
  const usuario = await buscarPorId(usuarioId)
  if (!usuario) {
    throw errorCon(404, "Usuario no encontrado")
  }
  return sinPassword(usuario)
}

export async function actualizarMiPerfil(usuarioId, datos) {
  const actual = await buscarPorId(usuarioId)
  if (!actual) {
    throw errorCon(404, "Usuario no encontrado")
  }

  const cambios = {}
  if (datos.username !== undefined) {
    const username = typeof datos.username === "string" ? datos.username.trim() : ""
    if (!username || username.length < 3) {
      throw errorCon(400, "El username tiene que tener al menos 3 caracteres")
    }
    await chequearUsernameLibre(username, usuarioId)
    cambios.username = username
  }

  if (datos.fotoPerfil !== undefined) {
    cambios.fotoPerfil = validarFotoPerfil(datos.fotoPerfil)
  }

  const actualizado = await actualizar(usuarioId, cambios)
  return sinPassword(actualizado)
}

export async function obtenerPerfilPublico(idObjetivo) {
  const usuario = await buscarPorId(idObjetivo)
  if (!usuario) {
    throw errorCon(404, "No existe ese usuario")
  }

  const alimentos = await buscarPublicosDeUsuario(usuario._id)

  return {
    usuario: {
      _id: usuario._id,
      username: usuario.username,
      fotoPerfil: usuario.fotoPerfil || ""
    },
    alimentos: alimentos
  }
}
