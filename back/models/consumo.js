import mongoose from "mongoose"
import { MODOS_CANTIDAD } from "../utils/porciones.js"

export const ORIGENES = ["fatsecret", "comunidad", "propio"]

const consumoSchema = new mongoose.Schema({
  fecha: {
    type: String,
    required: true
  },
  nombre: {
    type: String,
    required: true
  },
  porcion: {
    type: String,
    required: true
  },
  calorias: {
    type: Number,
    required: true,
    min: 0
  },
  carbohidratos: {
    type: Number,
    required: true,
    min: 0
  },
  proteinas: {
    type: Number,
    required: true,
    min: 0
  },
  grasas: {
    type: Number,
    required: true,
    min: 0
  },
  // Valores base de 1 porcion para recalcular al editar la cantidad o gramos
  basePorcion: {
    type: String,
    default: ""
  },
  baseCalorias: {
    type: Number,
    min: 0,
    default: 0
  },
  baseCarbohidratos: {
    type: Number,
    min: 0,
    default: 0
  },
  baseProteinas: {
    type: Number,
    min: 0,
    default: 0
  },
  baseGrasas: {
    type: Number,
    min: 0,
    default: 0
  },
  modoCantidad: {
    type: String,
    enum: MODOS_CANTIDAD,
    default: "porciones"
  },
  cantidad: {
    type: Number,
    min: 0.01,
    default: 1
  },
  origen: {
    type: String,
    enum: ORIGENES,
    default: "fatsecret"
  },
  alimentoId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Alimento",
    default: null
  },
  fatsecretId: {
    type: String,
    default: ""
  },
  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Usuario",
    required: true
  },
  fechaDeCreacion: {
    type: Date,
    default: Date.now
  }
})

export const Consumo = mongoose.model("Consumo", consumoSchema)
