import {
  actualizar,
  buscarPorId,
  buscarPorUsuario,
  buscarPublicosOPropios,
  eliminar,
  guardar
} from "../repositories/alimentos.repository.js"
import { buscarEnFatSecret, obtenerPorcionesFatSecret } from "./fatsecret.service.js"
import { errorCon } from "../utils/errores.js"

function validarAlimento(datos) {
  const nombre = typeof datos.nombre === "string" ? datos.nombre.trim() : ""
  const porcion = typeof datos.porcion === "string" ? datos.porcion.trim() : ""
  const calorias = Number(datos.calorias)
  const carbohidratos = Number(datos.carbohidratos)
  const proteinas = Number(datos.proteinas)
  const grasas = Number(datos.grasas)
  const publico = datos.publico !== undefined ? Boolean(datos.publico) : true

  if (!nombre || !porcion) {
    throw errorCon(400, "Completá el nombre y la porción del alimento")
  }
  if (
    isNaN(calorias) || calorias < 0 ||
    isNaN(carbohidratos) || carbohidratos < 0 ||
    isNaN(proteinas) || proteinas < 0 ||
    isNaN(grasas) || grasas < 0
  ) {
    throw errorCon(400, "Las calorías y macros tienen que ser números mayores o iguales a 0")
  }

  return {
    nombre: nombre,
    porcion: porcion,
    calorias: Math.round(calorias),
    carbohidratos: Math.round(carbohidratos * 10) / 10,
    proteinas: Math.round(proteinas * 10) / 10,
    grasas: Math.round(grasas * 10) / 10,
    publico: publico
  }
}

function chequearQueSeaTuyo(alimento, usuarioId) {
  if (alimento.usuario.toString() !== usuarioId) {
    throw errorCon(403, "No podés modificar un alimento que no es tuyo")
  }
}

function formatearAlimentoBD(alimento, usuarioActualId) {
  const creador = alimento.usuario
  const esMio =
    creador && creador._id
      ? creador._id.toString() === usuarioActualId
      : alimento.usuario.toString() === usuarioActualId

  return {
    id: String(alimento._id),
    alimentoId: String(alimento._id),
    origen: esMio ? "propio" : "comunidad",
    nombre: alimento.nombre,
    porcion: alimento.porcion,
    calorias: alimento.calorias,
    carbohidratos: alimento.carbohidratos,
    proteinas: alimento.proteinas,
    grasas: alimento.grasas,
    publico: alimento.publico,
    creador:
      creador && creador.username
        ? {
            _id: creador._id,
            username: creador.username,
            fotoPerfil: creador.fotoPerfil || ""
          }
        : null
  }
}

export async function buscarAlimentos(query, usuarioId) {
  const texto = typeof query === "string" ? query.trim() : ""

  const [locales, fatSecret] = await Promise.all([
    buscarPublicosOPropios(texto, usuarioId),
    buscarEnFatSecret(texto)
  ])

  const propiosYComunidad = locales.map((item) => formatearAlimentoBD(item, usuarioId))
  const combinados = [...propiosYComunidad, ...fatSecret.alimentos]

  return {
    resultados: combinados,
    total: combinados.length,
    avisoApi: fatSecret.avisoApi
  }
}

export async function listarMisAlimentos(usuarioId) {
  return await buscarPorUsuario(usuarioId)
}

export async function crearAlimento(datos, usuarioId) {
  const limpios = validarAlimento(datos)
  limpios.usuario = usuarioId
  return await guardar(limpios)
}

export async function editarAlimento(id, datos, usuarioId) {
  const existente = await buscarPorId(id)
  if (!existente) {
    throw errorCon(404, "No existe un alimento con id " + id)
  }
  chequearQueSeaTuyo(existente, usuarioId)

  // Permitir cambiar solo visibilidad desde el perfil o editar todo el alimento
  if (
    datos.publico !== undefined &&
    datos.nombre === undefined &&
    datos.porcion === undefined &&
    datos.calorias === undefined
  ) {
    return await actualizar(id, { publico: Boolean(datos.publico) })
  }

  const limpios = validarAlimento({
    nombre: datos.nombre !== undefined ? datos.nombre : existente.nombre,
    porcion: datos.porcion !== undefined ? datos.porcion : existente.porcion,
    calorias: datos.calorias !== undefined ? datos.calorias : existente.calorias,
    carbohidratos:
      datos.carbohidratos !== undefined ? datos.carbohidratos : existente.carbohidratos,
    proteinas: datos.proteinas !== undefined ? datos.proteinas : existente.proteinas,
    grasas: datos.grasas !== undefined ? datos.grasas : existente.grasas,
    publico: datos.publico !== undefined ? datos.publico : existente.publico
  })

  return await actualizar(id, limpios)
}

export async function borrarAlimento(id, usuarioId) {
  const existente = await buscarPorId(id)
  if (!existente) {
    throw errorCon(404, "No existe un alimento con id " + id)
  }
  chequearQueSeaTuyo(existente, usuarioId)
  return await eliminar(id)
}

export async function obtenerDetalleFatSecret(foodId) {
  if (!foodId) {
    throw errorCon(400, "Falta el id del alimento de FatSecret")
  }
  try {
    const porciones = await obtenerPorcionesFatSecret(foodId)
    return { porciones: porciones }
  } catch (error) {
    return { porciones: [] }
  }
}
