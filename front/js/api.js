import { BASE_URL } from "./auth.js"

function headers(token) {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`
  }
}

async function leerRespuesta(respuesta, mensajePorDefecto) {
  const datos = await respuesta.json()
  if (!respuesta.ok) {
    const error = new Error(datos.mensaje || mensajePorDefecto)
    error.status = respuesta.status
    throw error
  }
  return datos
}

export async function obtenerMiPerfil(token) {
  const respuesta = await fetch(`${BASE_URL}/usuarios/perfil`, {
    headers: headers(token)
  })
  return await leerRespuesta(respuesta, "No se pudo cargar tu perfil")
}

export async function actualizarMiPerfil(datosPerfil, token) {
  const respuesta = await fetch(`${BASE_URL}/usuarios/perfil`, {
    method: "PUT",
    headers: headers(token),
    body: JSON.stringify(datosPerfil)
  })
  return await leerRespuesta(respuesta, "No se pudo actualizar el perfil")
}

export async function obtenerPerfilPublico(idUsuario, token) {
  const respuesta = await fetch(`${BASE_URL}/usuarios/${idUsuario}/publico`, {
    headers: headers(token)
  })
  return await leerRespuesta(respuesta, "No se pudo cargar el perfil del usuario")
}

export async function obtenerConsumosDia(fecha, token) {
  const respuesta = await fetch(`${BASE_URL}/consumos?fecha=${encodeURIComponent(fecha)}`, {
    headers: headers(token)
  })
  return await leerRespuesta(respuesta, "No se pudieron cargar los alimentos del día")
}

export async function obtenerSemana(fecha, hoy, token) {
  const params = new URLSearchParams({ fecha: fecha, hoy: hoy })
  const respuesta = await fetch(`${BASE_URL}/consumos/semana?${params.toString()}`, {
    headers: headers(token)
  })
  return await leerRespuesta(respuesta, "No se pudo cargar el resumen de la semana")
}

export async function agregarConsumo(consumo, token) {
  const respuesta = await fetch(`${BASE_URL}/consumos`, {
    method: "POST",
    headers: headers(token),
    body: JSON.stringify(consumo)
  })
  return await leerRespuesta(respuesta, "No se pudo agregar el alimento")
}

export async function editarConsumo(id, datosConsumo, token) {
  const respuesta = await fetch(`${BASE_URL}/consumos/${id}`, {
    method: "PUT",
    headers: headers(token),
    body: JSON.stringify(datosConsumo)
  })
  return await leerRespuesta(respuesta, "No se pudo editar la cantidad del alimento")
}

export async function borrarConsumo(id, token) {
  const respuesta = await fetch(`${BASE_URL}/consumos/${id}`, {
    method: "DELETE",
    headers: headers(token)
  })
  return await leerRespuesta(respuesta, "No se pudo borrar el alimento")
}

export async function guardarObjetivo(datosObjetivo, token) {
  const respuesta = await fetch(`${BASE_URL}/objetivos`, {
    method: "PUT",
    headers: headers(token),
    body: JSON.stringify(datosObjetivo)
  })
  return await leerRespuesta(respuesta, "No se pudo guardar el objetivo")
}

export async function buscarAlimentos(query, token) {
  const respuesta = await fetch(`${BASE_URL}/alimentos/buscar?q=${encodeURIComponent(query)}`, {
    headers: headers(token)
  })
  return await leerRespuesta(respuesta, "No se pudieron buscar alimentos")
}

export async function obtenerDetalleFatSecret(foodId, token) {
  const respuesta = await fetch(
    `${BASE_URL}/alimentos/fatsecret/${encodeURIComponent(foodId)}`,
    { headers: headers(token) }
  )
  return await leerRespuesta(respuesta, "No se pudo obtener el detalle de porciones")
}

export async function obtenerMisAlimentos(token) {
  const respuesta = await fetch(`${BASE_URL}/alimentos/mios`, {
    headers: headers(token)
  })
  return await leerRespuesta(respuesta, "No se pudieron cargar tus alimentos creados")
}

export async function crearAlimento(alimento, token) {
  const respuesta = await fetch(`${BASE_URL}/alimentos`, {
    method: "POST",
    headers: headers(token),
    body: JSON.stringify(alimento)
  })
  return await leerRespuesta(respuesta, "No se pudo crear el alimento")
}

export async function editarAlimento(id, datosAlimento, token) {
  const respuesta = await fetch(`${BASE_URL}/alimentos/${id}`, {
    method: "PUT",
    headers: headers(token),
    body: JSON.stringify(datosAlimento)
  })
  return await leerRespuesta(respuesta, "No se pudo editar el alimento")
}

export async function borrarAlimento(id, token) {
  const respuesta = await fetch(`${BASE_URL}/alimentos/${id}`, {
    method: "DELETE",
    headers: headers(token)
  })
  return await leerRespuesta(respuesta, "No se pudo eliminar el alimento")
}
