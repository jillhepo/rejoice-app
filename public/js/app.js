import { initFormHandler,  appendNewTestimonyDOM} from "./components/form.handler.js";
import { initGalleryHandler } from "./components/gallery.handler.js";
import { apiService } from "./services/api.service.js";

document.addEventListener("DOMContentLoaded", async () => {
  // Inicializar manejadores visuales e interactivos
  initFormHandler();
  initGalleryHandler();

  // Cargar testimonios guardados dinámicamente al abrir la página [cite: 43]
  try {
    const testimonies = await apiService.getTestimonies();
    testimonies.forEach((t) => {
      // Reutiliza la función que creamos en el paso anterior para pintar en el DOM
      appendNewTestimonyDOM(t);
    });
  } catch (error) {
    console.error("Error al cargar testimonios iniciales:", error);
  }
});
