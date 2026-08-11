const express = require("express");

const app = express();

app.set("view engine", "ejs");
app.set("views", "./views");

app.use(express.static("public"));

const videojuegos = [
  {
    id: 1,
    nombre: "Minecraft",
    genero: "Sandbox",
    precio: 89900,
    stock: 5,
    desarrollador: {
      nombre: "Mojang",
      pais: "Suecia",
    },
  },
  {
    id: 2,
    nombre: "GTA V",
    genero: "Acción",
    precio: 120000,
    stock: 2,
    desarrollador: {
      nombre: "Rockstar Games",
      pais: "Estados Unidos",
    },
  },
  {
    id: 3,
    nombre: "Hollow Knight",
    genero: "Metroidvania",
    precio: 45000,
    stock: 0,
    desarrollador: {
      nombre: "Team Cherry",
      pais: "Australia",
    },
  },
  {
    id: 4,
    nombre: "FIFA 25",
    genero: "Deportes",
    precio: 180000,
    stock: 8,
    desarrollador: {
      nombre: "EA Sports",
      pais: "Estados Unidos",
    },
  },
];

app.get("/", (req, res) => {
  res.render("index", { videojuegos });
});

app.get("/videojuego/:id", (req, res) => {
  const id = Number(req.params.id);

  const videojuego = videojuegos.find((v) => v.id === id);

  res.render("detalle", { videojuego });
});

app.listen(3000, () => {
  console.log("Servidor en http://localhost:3000");
});
