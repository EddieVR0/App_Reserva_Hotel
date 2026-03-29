const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

const cors = require("cors");
app.use(cors());

const { createReservaTable } = require("./src/models/reservamodel.js");

const reservasRouter = require("./src/routes/reservarouter.js");


const path = require("path");

// sirve todo lo que está en frontend
app.use(express.json());
app.use(express.static(path.join(__dirname, "frontend")));

// aquí conectas todo

createReservaTable();


app.use("/reservas", reservasRouter);


app.listen(PORT,() => {

    console.log(`Servidor corriendo en puerto http://localhost:${PORT}`);
    console.log(`RUTA WEB: http://localhost:${PORT}/pages/view.html`);


})
 
