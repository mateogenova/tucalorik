/**
 * Crea un Error con codigo HTTP para que el controller responda con el status correcto.
 */
export function errorCon(status, mensaje) {
  const error = new Error(mensaje)
  error.status = status
  return error
}
