const path = require("path");
const mongoose = require("mongoose");
const dns = require("dns");
require("dotenv").config({
  path: path.join(__dirname, "..", ".env"),
  override: true,
});

dns.setServers(
  (process.env.MONGODB_DNS_SERVERS || "8.8.8.8,1.1.1.1")
    .split(",")
    .map((server) => server.trim())
    .filter(Boolean),
);

async function conectarDB() {
  if (!process.env.MONGODB_URI) {
    throw new Error("Falta MONGODB_URI en el archivo .env.");
  }

  await mongoose.connect(process.env.MONGODB_URI, {
    dbName: process.env.MONGODB_DATABASE || "catalogo_videojuegos",
    serverSelectionTimeoutMS: 5000,
  });
}

module.exports = conectarDB;
