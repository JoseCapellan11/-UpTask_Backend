import mongoose from "mongoose";
import colors from "colors";
import dns from "node:dns";

// Usar DNS públicos para resolver la dirección del cluster de MongoDB Atlas
dns.setServers(["8.8.8.8", "1.1.1.1"]);

export const connectDB = async () => {
  try {
    const {connection} = await mongoose.connect(process.env.DATABASE_URL)
    const url = `${connection.host}:${connection.port}`
    console.log(colors.magenta.bold(`MongoDB conectado en ${url}`))
  } catch (error) {
    console.error(colors.red.bold("Error al conectar a MongoDB"), error);
  }
};