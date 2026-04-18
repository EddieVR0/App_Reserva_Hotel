import { initCrear } from "./controllers/crear.js";
import { initReservas } from "./controllers/reservas.js";
import { initEliminar } from "./controllers/eliminar.js";
import { initView } from "./controllers/view.js";



document.addEventListener("DOMContentLoaded", () => {

  // SOLO ejecuta si el elemento existe (esto es clave)
  if (document.getElementById("formCrear")) {
    initCrear();
  }


  if (document.getElementById("listaReservas")) {
    initReservas();
  }

  if (document.getElementById("listaReservasView")) {
    initView();
  }

});