import jwt from "jsonwebtoken"

/**
 * Middleware de autorizacion que valida el token Bearer enviado por el cliente.
 */
export function pedirToken(req, res, next) {
  const cabecera = req.headers.authorization
  const token = cabecera && cabecera.split(" ")[1]

  if (!token) {
    return res.status(401).json({ mensaje: "Falta el token de autorización" })
  }

  try {
    const datos = jwt.verify(token, process.env.JWT_SECRET)
    req.usuario = datos
    next()
  } catch (error) {
    res.status(401).json({ mensaje: "El token no es válido o venció" })
  }
}
