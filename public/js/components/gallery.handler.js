export function initGalleryHandler() {
  // 1. Corregimos el selector: Ahora busca por ID
  const slider = document.getElementById("promises-slider");
  const btnPrev = document.getElementById("slider-prev");
  const btnNext = document.getElementById("slider-next");

  // Si no estamos en la página donde existe el slider, detenemos la ejecución
  if (!slider) return;

  // 2. Aplicamos DRY: Generar las 20 imágenes dinámicamente
  slider.innerHTML = ""; // Limpiamos el contenedor
  for (let i = 1; i <= 20; i++) {
    // Convierte 1 en "01", 2 en "02", etc.
    const numeroFormateado = i.toString().padStart(2, "0");

    // Creamos la tarjeta y la imagen
    const card = document.createElement("div");
    card.className = "slider-card";

    const img = document.createElement("img");
    img.src = `./images/promesa_${numeroFormateado}.svg`;
    img.alt = `Promesa ${i}`;

    card.appendChild(img);
    slider.appendChild(card); // Lo insertamos en el HTML
  }

  // 3. Lógica de los botones ya funcional
  if (btnPrev && btnNext) {
    btnNext.addEventListener("click", () => {
      slider.scrollLeft += slider.offsetWidth / 2;
    });

    btnPrev.addEventListener("click", () => {
      slider.scrollLeft -= slider.offsetWidth / 2;
    });
  }
}
