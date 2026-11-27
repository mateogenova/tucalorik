import mongoose from "mongoose"

const alimentoSchema = new mongoose.Schema({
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
  publico: {
    type: Boolean,
    default: true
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

export const Alimento = mongoose.model("Alimento", alimentoSchema)
