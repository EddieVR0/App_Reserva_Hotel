export function initReservas() {
  const contenedor = document.getElementById("listaReservas");
  if (!contenedor) return;

  fetch("http://localhost:3000/reservas")
    .then(res => res.json())
    .then(data => {

      contenedor.innerHTML = "";

      if (!Array.isArray(data) || data.length === 0) {
        contenedor.innerHTML = "<p>No hay reservas disponibles</p>";
        return;
      }

      data.forEach(reserva => {
        contenedor.innerHTML += `
          <p><strong>Nombre:</strong> ${reserva.nombre}</p>
          <p><strong>Fecha:</strong> ${reserva.fecha}</p>
          <p><strong>Personas:</strong> ${reserva.cantidad_personas}</p>
          <hr>
        `;
      });

    })
    .catch(err => {
      console.error(err);
      contenedor.innerHTML = "<p>Error al cargar reservas</p>";
    });
}