
export function initReservas() {

// primero obtenemos el contenedor donde voy a mostrar todo 

  const contenedor = document.getElementById("listaReservas");
  if(!contenedor) return;

// fetch para obetener los datos de mi apiresssssss

  fetch("http://localhost:3000/reservas") 
    .then(res => res.json())
    .then(data => {

      contenedor.innerHTML = "";

        // aqui validamos que el array de reservas no este vacio, si esta vacio le decimos que no hay reservas)
      if (!Array.isArray(data) || data.length === 0) {
        contenedor.innerHTML = "<p>No hay reservas disponibles</p>";
        return;
      }

// en caso de que si haya, mostramos la informacion recorriendo el array
// poniendolo en html vacano con su formato y clase para personalizar en el css


      data.forEach(reserva => {
        contenedor.innerHTML += `
          <div class="reserva-card">
            <p><strong>Nombre:</strong> ${reserva.nombre}</p>
            <p><strong>Fecha:</strong> ${reserva.fecha}</p>
            <p><strong>Personas:</strong> ${reserva.cantidad_personas}</p>
          </div>
        `;
      });

    })
    .catch(err => {
// aqui manejamos lo

      console.error(err);
      contenedor.innerHTML = "<p>Error al cargar reservas</p>";
    });
}
document.addEventListener("DOMContentLoaded", initReservas);