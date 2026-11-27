import {
  agregarConsumo,
  borrarConsumo,
  editarConsumo,
  obtenerResumenDia,
  obtenerSemana
} from "../services/consumos.service.js"

export async function listarDia(req, res) {
  try {
    const resumen = await obtenerResumenDia(req.usuario.id, req.query.fecha)
    res.json(resumen)
  } catch (error) {
    res.status(error.status || 500).json({ mensaje: error.message })
  }
}

export async function listarSemana(req, res) {
  try {
    const semana = await obtenerSemana(req.usuario.id, req.query.fecha, req.query.hoy)
    res.json(semana)
  } catch (error) {
    res.status(error.status || 500).json({ mensaje: error.message })
  }
}

export async function crear(req, res) {
  try {
    const nuevo = await agregarConsumo(req.usuario.id, req.body)
    res.status(201).json(nuevo)
  } catch (error) {
    res.status(error.status || 500).json({ mensaje: error.message })
  }
}

export async function editar(req, res) {
  try {
    const actualizado = await editarConsumo(req.params.id, req.usuario.id, req.body)
    res.json(actualizado)
  } catch (error) {
    res.status(error.status || 500).json({ mensaje: error.message })
  }
}

export async function borrar(req, res) {
  try {
    await borrarConsumo(req.params.id, req.usuario.id)
    res.json({ mensaje: "Consumo " + req.params.id + " borrado" })
  } catch (error) {
    res.status(error.status || 500).json({ mensaje: error.message })
  }
}
