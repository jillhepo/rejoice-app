import { apiService } from "../services/api.service.js";

export function initFormHandler() {
  const formPrayer = document.getElementById("form-prayer");
  const formTestimony = document.getElementById("form-testimony");
  const alertContainer = document.getElementById("form-alert-container");

  // ==========================================
  // 1. SessionStorage: Persistencia de Borradores
  // ==========================================
  const setupDraftPersistence = (form, storageKey) => {
    // Cargar datos previos si existen
    const savedDraft = JSON.parse(sessionStorage.getItem(storageKey));
    if (savedDraft) {
      Object.keys(savedDraft).forEach((key) => {
        const input = form.querySelector(`#${key}`);
        if (input) input.value = savedDraft[key];
      });
    }

    // Escuchar cambios para salvar en tiempo real
    form.addEventListener("input", () => {
      const formData = {};
      form.querySelectorAll("input, textarea").forEach((input) => {
        if (input.id) formData[input.id] = input.value;
      });
      sessionStorage.setItem(storageKey, JSON.stringify(formData));
    });
  };

  setupDraftPersistence(formPrayer, "draft_prayer");
  setupDraftPersistence(formTestimony, "draft_testimony");

  // ==========================================
  // 2. Renderizado Seguro Alertas (Bootstrap 5 Style)
  // ==========================================
  const showAlert = (message, type = "success") => {
    alertContainer.innerHTML = `
            <div class="alert alert-${type} alert-dismissible fade show" role="alert">
                <div>${message}</div>
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
            </div>
        `;
  };

  // ==========================================
  // 3. Envío de Peticiones de Oración
  // ==========================================
  formPrayer.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!formPrayer.checkValidity()) {
      formPrayer.classList.add("was-validated");
      return;
    }

    const data = {
      name: document.getElementById("prayer-name").value,
      city: document.getElementById("prayer-city").value,
      email: document.getElementById("prayer-email").value,
      prayer: document.getElementById("prayer-content").value,
    };

    try {
      const res = await apiService.postPrayer(data);
      showAlert(res.message, "success");
      formPrayer.reset();
      formPrayer.classList.remove("was-validated");
      sessionStorage.removeItem("draft_prayer");
    } catch (err) {
      showAlert(err.message || "Error al enviar la petición.", "danger");
    }
  });

  // ==========================================
  // 4. Envío de Testimonios e Inserción Dinámica Dinámica
  // ==========================================
  formTestimony.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!formTestimony.checkValidity()) {
      formTestimony.classList.add("was-validated");
      return;
    }

    const data = {
      name: document.getElementById("testimony-name").value,
      city: document.getElementById("testimony-city").value,
      testimony: document.getElementById("testimony-content").value,
    };

    try {
      const res = await apiService.postTestimony(data);
      showAlert(res.message, "success");

      // Inserción dinámica optimista en el feed público
      appendNewTestimonyDOM(res.data);

      formTestimony.reset();
      formTestimony.classList.remove("was-validated");
      sessionStorage.removeItem("draft_testimony");
    } catch (err) {
      showAlert(err.message || "Error al enviar el testimonio.", "danger");
    }
  });
}

// Inserción limpia en el Feed sin recargar la página (Mitigación total de XSS)
// Inserción limpia en el Feed con ventana expansible (Exportada para app.js)
export function appendNewTestimonyDOM(testimonyData) {
  const container = document.getElementById("testimonies-container");
  if (!container) return;

  const col = document.createElement("div");
  col.className = "col-md-4 animation-fade-in"; 

  const card = document.createElement("div");
  // Estilos interactivos para simular un elemento cliqueable
  card.className = "card h-100 shadow-sm border-0 border-top border-success border-3";
  card.style.cursor = "pointer";
  card.style.transition = "transform 0.2s, box-shadow 0.2s";
  
  // Efectos visuales modernos al pasar el mouse (Hover)
  card.onmouseover = () => { card.style.transform = "translateY(-5px)"; card.classList.add("shadow"); };
  card.onmouseout = () => { card.style.transform = "translateY(0)"; card.classList.remove("shadow"); };

  const body = document.createElement("div");
  body.className = "card-body";

  // 1. TÍTULO PRINCIPAL: Nombre de la persona
  const title = document.createElement("h5");
  title.className = "card-title fw-bold text-success mb-1";
  title.textContent = testimonyData.name; 

  // 2. SUBTÍTULO: Ubicación o Ciudad
  const subtitle = document.createElement("h6");
  subtitle.className = "card-subtitle mb-3 text-muted small fw-normal";
  subtitle.textContent = `📍 ${testimonyData.city}`; 

  // 3. TEXTO: Vista previa acortada a 3 líneas
  const text = document.createElement("p");
  text.className = "card-text fst-italic text-muted mb-2";
  text.style.display = "-webkit-box";
  text.style.webkitLineClamp = "3";
  text.style.webkitBoxOrient = "vertical";
  text.style.overflow = "hidden";
  text.textContent = `"${testimonyData.testimony}"`;

  const readMore = document.createElement("small");
  readMore.className = "text-primary fw-bold d-block mt-2";
  readMore.textContent = "Leer testimonio completo...";

  body.appendChild(title);
  body.appendChild(subtitle);
  body.appendChild(text);
  body.appendChild(readMore);
  card.appendChild(body);
  col.appendChild(card);

  // --- LÓGICA DE EXPANSIÓN AL HACER CLIC ---
  card.addEventListener("click", () => {
    document.getElementById("testimonyModalAuthor").textContent = `Por: ${testimonyData.name} | 📍 ${testimonyData.city}`;
    document.getElementById("testimonyModalText").textContent = `"${testimonyData.testimony}"`;
    
    // Disparar el modal nativo de Bootstrap 5
    const modalInstance = bootstrap.Modal.getOrCreateInstance(document.getElementById("testimonyModal"));
    modalInstance.show();
  });

  // Inserta el testimonio arriba en la cuadrícula
  container.insertBefore(col, container.firstChild);
}