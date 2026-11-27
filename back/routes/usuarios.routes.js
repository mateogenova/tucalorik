import express from "express"
import {
  editarMiPerfil,
  login,
  miPerfil,
  registrar,
  verPerfilPublico
} from "../controllers/usuarios.controller.js"
import { pedirToken } from "../middlewares/autorizacion.middleware.js"

const router = express.Router()

router.post("/registro", registrar)
router.post("/login", login)

router.get("/perfil", pedirToken, miPerfil)
router.put("/perfil", pedirToken, editarMiPerfil)
router.get("/:id/publico", pedirToken, verPerfilPublico)

export default router
