export function initView() {
  const contenedor = document.getElementById("listaReservasView");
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
            <div>
              <strong>ID:</strong> ${reserva.id} |
              <strong>${reserva.nombre}</strong> - ${reserva.fecha} (${reserva.cantidad_personas})
            </div>
          `;
      });

    })
    .catch(err => {
      console.error(err);
      contenedor.innerHTML = "<p>Error al cargar reservas</p>";
    });
}