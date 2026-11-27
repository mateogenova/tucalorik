import dotenv from "dotenv"
dotenv.config()

import express from "express"
import cors from "cors"
import { conectarBase } from "./config/db.js"
import { pedirToken } from "./middlewares/autorizacion.middleware.js"
import usuariosRouter from "./routes/usuarios.routes.js"
import alimentosRouter from "./routes/alimentos.routes.js"
import consumosRouter from "./routes/consumos.routes.js"
import objetivosRouter from "./routes/objetivos.routes.js"

await conectarBase()

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json({ limit: "2mb" }))

// El anotador: registra en consola cada pedido que llega
app.use((req, res, next) => {
  console.log(req.method + " " + req.url)
  next()
})

app.get("/", (req, res) => {
  res.json({ mensaje: "API de Tucalorik funcionando" })
})

// Sin candado en registro y login (las rutas de perfil adentro llevan pedirToken)
app.use("/usuarios", usuariosRouter)

// Con candado: todas las rutas de estos recursos requieren token valido
app.use("/alimentos", pedirToken, alimentosRouter)
app.use("/consumos", pedirToken, consumosRouter)
app.use("/objetivos", pedirToken, objetivosRouter)

// 404 general para rutas inexistentes
app.use((req, res) => {
  res.status(404).json({ mensaje: "Esa ruta no existe en Tucalorik" })
})

// Middleware de errores
app.use((err, req, res, next) => {
  console.error(err)
  const codigo = err.status || 500
  res.status(codigo).json({
    mensaje: err.message || "Algo salió mal en el servidor (error " + codigo + ")"
  })
})

app.listen(PORT, () => {
  console.log("Tucalorik escuchando en http://localhost:" + PORT)
})
