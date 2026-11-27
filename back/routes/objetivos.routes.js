import express from "express"
import { guardar, obtener } from "../controllers/objetivos.controller.js"

const router = express.Router()

router.get("/", obtener)
router.put("/", guardar)

export default router
