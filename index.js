const express = require("express");
const mongoose = require("mongoose");
const conectarDB = require("./config/db");
const videojuegosRouter = require("./routes/videojuegos");

const app = express();
app.use(express.json());
app.use("/api/videojuegos", videojuegosRouter);

async function iniciarServidor() {
  await conectarDB();

  app.listen(3000, () => {
    console.log("Servidor en http://localhost:3000");
  });
}

iniciarServidor().catch((error) => {
  console.error("No se pudo iniciar el servidor:", error.message);
  process.exitCode = 1;
});

process.on("SIGINT", async () => {
  await mongoose.connection.close();
  process.exit(0);
});
