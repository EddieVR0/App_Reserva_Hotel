const db = require("../config/database.js");

// aqui cree la table para esta web de reserva de citas

const createReservaTable = () => {

    db.run(`
      CREATE TABLE IF NOT EXISTS reservas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL,
        fecha TEXT NOT NULL,
        cantidad_personas INTEGER NOT NULL
      )
    `);

};

//  esta funcion es para obtener todas las reservas de la base de datos, 
//  y se le pasa un callback para manejar el resultado de la consulta

const getReservas = (callback) => {

    db.all(`SELECT * FROM reservas`, [], (err, rows) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, rows);
      }
    });

};


// funcion para crear una nueva reserva 
// y logica para validar que no se sobrepase el limite de personas por dia, que en este caso es 50 personas

const createReserva = (nombre, fecha, cantidad_personas, callback) => {
  
  const LIMITE = 50;

  db.get(
    `SELECT SUM(cantidad_personas) as total FROM reservas WHERE fecha = ?`,
    [fecha],
    (err, row) => {
      if (err) return callback(err);

      const total = row?.total || 0;

      if (total + cantidad_personas > LIMITE) {
        return callback(null, { error: "El limite son 50 personas" });
      }

      db.run(
        `INSERT INTO reservas (nombre, fecha, cantidad_personas) VALUES (?, ?, ?)`,
        [nombre, fecha, cantidad_personas],
        function (err) {
          if (err) return callback(err);

          callback(null, {
            message: "Reserva creada",
            id: this.lastID
          });
        }
      );
    }
  );
};






const getReservasByFecha = (fecha, callback) => {

      db.all(
        `SELECT * FROM reservas WHERE fecha = ?`,
        [fecha],
        (err, rows) => {
          callback(err, rows);
        }
      );

};



const deleteReserva = (id, callback) => {
  db.run(
    `DELETE FROM reservas WHERE id = ?`,
    [id],
    function (err) {
      if (err) return callback(err);

      // this.changes = cuántas filas se eliminaron
      if (this.changes === 0) {
        return callback(null, { error: "Reserva no encontrada" });
      }

      callback(null, { message: "Reserva eliminada" });
    }
  );
};



module.exports = {
    createReservaTable, 
    createReserva,
    getReservas, 
    getReservasByFecha, 
    deleteReserva
   };