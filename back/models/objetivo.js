import mongoose from "mongoose"

const objetivoSchema = new mongoose.Schema({
  fecha: {
    type: String,
    required: true
  },
  // true = cambio puntual solo para ese dia pasado; false = rige desde esa fecha hacia adelante.
  soloEseDia: {
    type: Boolean,
    default: false
  },
  calorias: {
    type: Number,
    required: true,
    min: 1
  },
  porcentajeCarbos: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  porcentajeProteinas: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  porcentajeGrasas: {
    type: Number,
    required: true,
    min: 0,
    max: 100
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

export const Objetivo = mongoose.model("Objetivo", objetivoSchema)
