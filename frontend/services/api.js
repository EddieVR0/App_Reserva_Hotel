
export async function apiFetch(url, options = {}) {
  try {
    const res = await fetch(url, options);
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || "Error en la petición");
    }

    return data;

  } catch (error) {
    console.error("API ERROR:", error.message);
    throw error;
  }
}