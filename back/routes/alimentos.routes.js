import express from "express"
import {
  borrar,
  buscar,
  crear,
  detalleFatSecret,
  editar,
  listarMios
} from "../controllers/alimentos.controller.js"

const router = express.Router()

router.get("/buscar", buscar)
router.get("/fatsecret/:foodId", detalleFatSecret)
router.get("/mios", listarMios)
router.post("/", crear)
router.put("/:id", editar)
router.delete("/:id", borrar)

export default router
