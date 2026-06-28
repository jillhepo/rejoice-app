// Al usar rutas relativas, el navegador hereda automáticamente el dominio de Glitch o Replit
const API_BASE_URL = "/api";

const handleResponse = async (response) => {
  const json = await response.json();
  if (!response.ok) {
    throw new Error(json.message || "Error en el servidor");
  }
  return json;
};

export const apiService = {
  async getTestimonies() {
    const response = await fetch(`${API_BASE_URL}/testimonies`);
    return handleResponse(response);
  },

  async postTestimony(data) {
    const response = await fetch(`${API_BASE_URL}/testimonies`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  async postPrayer(data) {
    const response = await fetch(`${API_BASE_URL}/prayers`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },
};
