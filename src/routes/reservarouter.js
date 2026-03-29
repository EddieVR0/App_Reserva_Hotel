const express = require("express");
const router = express.Router();

const {  createReserva, getReservas, getReservasByFecha, deleteReserva } = require("../models/reservamodel.js");

router.get("/", (req, res) => {
  const { fecha } = req.query;

  if (fecha) {

    getReservasByFecha(fecha, (err, data) => {
      if (err) {
        return res.status(500).json({ error: "Error al obtener reservas" });
      }

      return res.json(data);
    });
  } else {

    getReservas((err, data) => {
      if (err) {
        return res.status(500).json({ error: "Error al obtener reservas" });
      }

      res.json(data);
    });
  }
});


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