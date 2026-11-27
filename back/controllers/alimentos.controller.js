import {
  borrarAlimento,
  buscarAlimentos,
  crearAlimento,
  editarAlimento,
  listarMisAlimentos,
  obtenerDetalleFatSecret
} from "../services/alimentos.service.js"

export async function buscar(req, res) {
  try {
    const resultado = await buscarAlimentos(req.query.q, req.usuario.id)
    res.json(resultado)
  } catch (error) {
    res.status(error.status || 500).json({ mensaje: error.message })
  }
}

export async function listarMios(req, res) {
  try {
    const lista = await listarMisAlimentos(req.usuario.id)
    res.json(lista)
  } catch (error) {
    res.status(error.status || 500).json({ mensaje: error.message })
  }
}

export async function crear(req, res) {
  try {
    const nuevo = await crearAlimento(req.body, req.usuario.id)
    res.status(201).json(nuevo)
  } catch (error) {
    res.status(error.status || 500).json({ mensaje: error.message })
  }
}

export async function editar(req, res) {
  try {
    const actualizado = await editarAlimento(req.params.id, req.body, req.usuario.id)
    res.json(actualizado)
  } catch (error) {
    res.status(error.status || 500).json({ mensaje: error.message })
  }
}

export async function borrar(req, res) {
  try {
    await borrarAlimento(req.params.id, req.usuario.id)
    res.json({ mensaje: "Alimento " + req.params.id + " borrado" })
  } catch (error) {
    res.status(error.status || 500).json({ mensaje: error.message })
  }
}

export async function detalleFatSecret(req, res) {
  try {
    const detalle = await obtenerDetalleFatSecret(req.params.foodId)
    res.json(detalle)
  } catch (error) {
    res.status(error.status || 500).json({ mensaje: error.message })
  }
}
