import {
  actualizarObjetivo,
  obtenerObjetivoDeFecha
} from "../services/objetivos.service.js"

export async function obtener(req, res) {
  try {
    const objetivo = await obtenerObjetivoDeFecha(req.usuario.id, req.query.fecha)
    res.json(objetivo)
  } catch (error) {
    res.status(error.status || 500).json({ mensaje: error.message })
  }
}

export async function guardar(req, res) {
  try {
    const objetivo = await actualizarObjetivo(req.usuario.id, req.body)
    res.json(objetivo)
  } catch (error) {
    res.status(error.status || 500).json({ mensaje: error.message })
  }
}
