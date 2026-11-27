import dns from "node:dns"
import mongoose from "mongoose"

/**
 * Establece la conexion con MongoDB Atlas usando la URI del .env.
 */
export async function conectarBase() {
  if (!process.env.MONGO_URI) {
    console.log("NO se pudo conectar a la base:")
    console.log("Falta completar MONGO_URI en el archivo back/.env")
    process.exit(1)
  }

  // En Windows, Node a veces queda apuntando a 127.0.0.1 y falla querySrv de mongodb+srv://
  const servidoresDns = dns.getServers()
  if (servidoresDns.length === 0 || servidoresDns.every((ip) => ip === "127.0.0.1" || ip === "::1")) {
    dns.setServers(["8.8.8.8", "1.1.1.1"])
  }

  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log("Conectado a MongoDB Atlas")
  } catch (error) {
    console.log("NO se pudo conectar a la base:")
    console.log(error.message)
    process.exit(1)
  }
}
