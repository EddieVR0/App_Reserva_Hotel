function initCrear() {
  const form = document.getElementById("formReserva");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const fecha = document.getElementById("fecha").value;
    const cantidad = document.getElementById("cantidad").value;

    const res = await fetch("http://localhost:3000/reservas", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        nombre,
        fecha,
        cantidad_personas: Number(cantidad)
      })
    });

    const data = await res.json();
    alert(data.message || data.error);
    form.reset();
  });
}
window.addEventListener("DOMContentLoaded", initCrear);