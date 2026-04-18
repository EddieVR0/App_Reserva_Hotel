const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// aqui iniciamos el servidor con app 



// cors es un middleware que permite que el frontend 
// pueda hacer peticiones al backend sin problemas de seguridad
const cors = require("cors");
app.use(cors());


const { createReservaTable } = require("./src/models/reservamodel.js");

const reservasRouter = require("./src/routes/reservarouter.js");


const path = require("path");

// express.json() para poder recibir datos en formato JSON
app.use(express.json());

// sirve todo lo que está en frontend
app.use(express.static(path.join(__dirname, "frontend")));

// aquí conectas todo y crea la base de datos en caso de que no exista, este metodo/funcion
//  esta en config 
createReservaTable();


// middleware el cual manejara todas mis rutas ya creadas en reservasrouter
app.use("/reservas", reservasRouter);


app.listen(PORT,() => {

    console.log(`Servidor corriendo en puerto http://localhost:${PORT}`);
    console.log(`RUTA WEB: http://localhost:${PORT}/pages/index.html`);


})
 
