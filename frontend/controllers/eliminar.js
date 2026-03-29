export function initEliminar() {
  const form = document.getElementById("formEliminar");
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
}
