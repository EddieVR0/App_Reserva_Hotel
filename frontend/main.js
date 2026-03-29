import { initCrear } from "./controllers/crear.js";
import { initReservas } from "./controllers/reservas.js";
import { initEliminar } from "./controllers/eliminar.js";
import { initView } from "./controllers/view.js";

initView()
initCrear();
initReservas();
initEliminar();