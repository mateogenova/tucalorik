import mongoose from "mongoose"

const usuarioSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  // Aca NO va la contrasena en texto plano: se guarda el hash generado con bcryptjs.
  password: {
    type: String,
    required: true
  },
  fotoPerfil: {
    type: String,
    default: ""
  },
  fechaDeCreacion: {
    type: Date,
    default: Date.now
  }
})

export const Usuario = mongoose.model("Usuario", usuarioSchema)
