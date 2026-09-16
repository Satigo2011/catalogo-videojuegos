const express = require("express");
const mongoose = require("mongoose");
const Videojuego = require("../models/Videojuego");

const router = express.Router();

function idValido(id) {
  return mongoose.isValidObjectId(id);
}

// CREATE
router.post("/", async (req, res) => {
  try {
    const ultimo = await Videojuego.findOne().sort({ id: -1 });
    const nuevo = await Videojuego.create({
      ...req.body,
      id: (ultimo?.id || 0) + 1,
    });

    res.status(201).json(nuevo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// READ - listar
router.get("/", async (req, res) => {
  try {
    const todos = await Videojuego.find().sort({ id: 1 });
    res.status(200).json(todos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// READ - consultar por id
router.get("/:id", async (req, res) => {
  if (!idValido(req.params.id)) {
    return res.status(404).json({ error: "Videojuego no encontrado" });
  }

  const videojuego = await Videojuego.findById(req.params.id);

  if (!videojuego) {
    return res.status(404).json({ error: "Videojuego no encontrado" });
  }

  res.status(200).json(videojuego);
});

// UPDATE
router.put("/:id", async (req, res) => {
  if (!idValido(req.params.id)) {
    return res.status(404).json({ error: "Videojuego no encontrado" });
  }

  try {
    const actualizado = await Videojuego.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true },
    );

    if (!actualizado) {
      return res.status(404).json({ error: "Videojuego no encontrado" });
    }

    res.status(200).json(actualizado);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  if (!idValido(req.params.id)) {
    return res.status(404).json({ error: "Videojuego no encontrado" });
  }

  const eliminado = await Videojuego.findByIdAndDelete(req.params.id);

  if (!eliminado) {
    return res.status(404).json({ error: "Videojuego no encontrado" });
  }

  res.status(204).send();
});

module.exports = router;
