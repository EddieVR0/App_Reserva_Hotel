const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// ruta donde estará el archivo .db
const dbPath = path.join(__dirname, "../../database/app.db");

// crear conexión
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Error conectando a SQLite:", err.message);
  } else {
    console.log("SQLite conectado correctamente");
  }
});

module.exports = db;
 