const express = require("express");
const router = express.Router();

const {  createReserva, getReservas, getReservasByFecha, deleteReserva } = require("../models/reservamodel.js");


// mis rutas con logica para busqueda, creación y eliminación de reservas



router.get("/", (req, res) => {

  const { fecha } = req.query;

    //  en caso de que se reciba una fecha por query(parametros) llama a getreservasbyfecha
    // metodo creado en el modelo (reservamodel)

  if (fecha) {

    getReservasByFecha(fecha, (err, data) => {
      if (err) {
        return res.status(500).json({ error: "Error al obtener reservas" });
      }

      return res.json(data); 
    });
  } else {

    // en caso de que no reciba fecha, pues simplemente llama todas las reservas

    getReservas((err, data) => {

      if (err) {
        return res.status(500).json({ error: "Error al obtener reservas" });
      }

      res.json(data);
    });
  }
});


// mi post para creas nuevas reservas

//  queda pendiente crear auth y mas logica para validad datos 

router.post("/", (req, res) => {

  const { nombre, fecha, cantidad_personas } = req.body;


  if (!nombre || !fecha || cantidad_personas <= 0) {
    return res.status(400).json({ error: "Datos inválidos" });
  }

  
  createReserva(nombre, fecha, cantidad_personas, (err, data) => {
    if (err) {
      return res.status(500).json({ error: "Error en el servidor" });
    }

    if (data.error) {
      return res.status(400).json(data);
    }

    res.json(data);
  });

});

// ruta para eliminar reservas por id, extraigo el id por los parametros de la ruta
//  y llama a la funcion deleteReserva creada tambien en el modelo 

router.delete("/:id", (req, res) => {
  const { id } = req.params;

  deleteReserva(id, (err, result) => {
    if (err) {
      return res.status(500).json({ error: "Error al eliminar reserva" });
    }

    if (result.error) {
      return res.status(404).json(result);
    }

    res.json(result);
  });
});


module.exports = router;