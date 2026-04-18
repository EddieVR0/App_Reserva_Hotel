function initEliminar() {

  const form = document.getElementById("formEliminar");
  const mostrarID = document.getElementById("verId");

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = document.getElementById("idEliminar").value;

    const res = await fetch(`http://localhost:3000/reservas/${id}`, {
      method: "DELETE"
    });

    const data = await res.json();
    alert(data.message || data.error);
  });

  if (mostrarID) {
    mostrarID.addEventListener("click", async (e) => {
      e.preventDefault();

      const res = await fetch("http://localhost:3000/reservas");
      const data = await res.json();

      alert("IDs de reservas:\n" + data.map(r => r.id + " - " + r.nombre).join("\n"));
    });
  }
}
initEliminar();