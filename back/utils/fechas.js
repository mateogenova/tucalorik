/**
 * Valida si un texto tiene formato YYYY-MM-DD y corresponde a una fecha real.
 */
export function esFechaValida(fecha) {
  if (typeof fecha !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
    return false
  }
  const [anio, mes, dia] = fecha.split("-").map(Number)
  const dt = new Date(Date.UTC(anio, mes - 1, dia))
  return (
    dt.getUTCFullYear() === anio &&
    dt.getUTCMonth() === mes - 1 &&
    dt.getUTCDate() === dia
  )
}

/**
 * Devuelve la fecha actual del servidor en formato YYYY-MM-DD.
 */
export function fechaHoyServidor() {
  const ahora = new Date()
  const anio = ahora.getFullYear()
  const mes = String(ahora.getMonth() + 1).padStart(2, "0")
  const dia = String(ahora.getDate()).padStart(2, "0")
  return `${anio}-${mes}-${dia}`
}

/**
 * Suma o resta dias a una fecha YYYY-MM-DD sin problemas de zona horaria.
 */
export function sumarDias(fechaStr, cantidadDias) {
  const [anio, mes, dia] = fechaStr.split("-").map(Number)
  const dt = new Date(Date.UTC(anio, mes - 1, dia + cantidadDias))
  const y = dt.getUTCFullYear()
  const m = String(dt.getUTCMonth() + 1).padStart(2, "0")
  const d = String(dt.getUTCDate()).padStart(2, "0")
  return `${y}-${m}-${d}`
}

/**
 * Devuelve las 7 fechas (lunes a domingo) de la semana que contiene a fechaStr.
 */
export function diasDeLaSemana(fechaStr) {
  const [anio, mes, dia] = fechaStr.split("-").map(Number)
  const dt = new Date(Date.UTC(anio, mes - 1, dia))
  // getUTCDay(): 0 = domingo, 1 = lunes ... 6 = sabado
  const indiceLunes = (dt.getUTCDay() + 6) % 7
  const lunes = sumarDias(fechaStr, -indiceLunes)
  const letras = ["L", "M", "M", "J", "V", "S", "D"]
  return letras.map((letra, i) => ({
    letra: letra,
    fecha: sumarDias(lunes, i)
  }))
}
