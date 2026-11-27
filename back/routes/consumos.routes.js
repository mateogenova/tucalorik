import express from "express"
import {
  borrar,
  crear,
  editar,
  listarDia,
  listarSemana
} from "../controllers/consumos.controller.js"

const router = express.Router()

router.get("/", listarDia)
router.get("/semana", listarSemana)
router.post("/", crear)
router.put("/:id", editar)
router.delete("/:id", borrar)

export default router
