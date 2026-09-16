const mongoose = require("mongoose");

const videojuegoSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      unique: true,
      sparse: true,
    },
    nombre: {
      type: String,
      required: true,
      trim: true,
    },
    genero: {
      type: String,
      required: true,
      trim: true,
    },
    precio: {
      type: Number,
      required: true,
      min: 0,
    },
    stock: {
      type: Number,
      required: true,
      min: 0,
    },
    desarrollador: {
      nombre: {
        type: String,
        required: true,
        trim: true,
      },
      pais: {
        type: String,
        required: true,
        trim: true,
      },
    },
  },
  {
    collection: "videojuegos",
    versionKey: false,
  },
);

module.exports = mongoose.model("Videojuego", videojuegoSchema);
