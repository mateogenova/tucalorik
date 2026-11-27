// Para publicar en Render (Clase 13), cambia esta linea por la URL de tu Web Service
export const BASE_URL = "https://tucalorik.onrender.com"

const CLAVE_TOKEN = "tucalorik_token"
const CLAVE_USUARIO = "tucalorik_usuario"

let token = localStorage.getItem(CLAVE_TOKEN) || ""
let usuarioActual = null

try {
  const guardado = localStorage.getItem(CLAVE_USUARIO)
  if (guardado) {
    usuarioActual = JSON.parse(guardado)
  }
} catch (error) {
  usuarioActual = null
}

export function getToken() {
  return token
}

export function getUsuarioActual() {
  return usuarioActual
}

export function setUsuarioActual(usuario) {
  usuarioActual = usuario
  if (usuario) {
    localStorage.setItem(CLAVE_USUARIO, JSON.stringify(usuario))
  } else {
    localStorage.removeItem(CLAVE_USUARIO)
  }
}

export function estaLogueado() {
  return token !== ""
}

function guardarSesion(datos) {
  token = datos.token
  localStorage.setItem(CLAVE_TOKEN, datos.token)
  setUsuarioActual(datos.usuario)
}

export function cerrarSesion() {
  token = ""
  usuarioActual = null
  localStorage.removeItem(CLAVE_TOKEN)
  localStorage.removeItem(CLAVE_USUARIO)
}

export async function registrar(datosUsuario) {
  const respuesta = await fetch(`${BASE_URL}/usuarios/registro`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datosUsuario)
  })
  const datos = await respuesta.json()
  if (!respuesta.ok) {
    throw new Error(datos.mensaje || "No se pudo crear la cuenta")
  }
  guardarSesion(datos)
  return datos
}

export async function login(email, password) {
  const respuesta = await fetch(`${BASE_URL}/usuarios/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: email, password: password })
  })
  const datos = await respuesta.json()
  if (!respuesta.ok) {
    throw new Error(datos.mensaje || "Email o contraseña incorrectos")
  }
  guardarSesion(datos)
  return datos
}
