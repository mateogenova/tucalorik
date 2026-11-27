import {
  actualizarMiPerfil,
  loginUsuario,
  obtenerMiPerfil,
  obtenerPerfilPublico,
  registrarUsuario
} from "../services/usuarios.service.js"

export async function registrar(req, res) {
  try {
    const resultado = await registrarUsuario(req.body)
    res.status(201).json(resultado)
  } catch (error) {
    res.status(error.status || 500).json({ mensaje: error.message })
  }
}

export async function login(req, res) {
  try {
    const resultado = await loginUsuario(req.body)
    res.json(resultado)
  } catch (error) {
    res.status(error.status || 500).json({ mensaje: error.message })
  }
}

export async function miPerfil(req, res) {
  try {
    const usuario = await obtenerMiPerfil(req.usuario.id)
    res.json(usuario)
  } catch (error) {
    res.status(error.status || 500).json({ mensaje: error.message })
  }
}

export async function editarMiPerfil(req, res) {
  try {
    const actualizado = await actualizarMiPerfil(req.usuario.id, req.body)
    res.json(actualizado)
  } catch (error) {
    res.status(error.status || 500).json({ mensaje: error.message })
  }
}

export async function verPerfilPublico(req, res) {
  try {
    const perfil = await obtenerPerfilPublico(req.params.id)
    res.json(perfil)
  } catch (error) {
    res.status(error.status || 500).json({ mensaje: error.message })
  }
}
