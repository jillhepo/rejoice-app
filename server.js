const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para entender los datos que envían los formularios (JSON)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- SIMULACIÓN DE BASE DE DATOS EN MEMORIA TEMPORAL ---
// Almacena los datos mientras el servidor esté activo, cumpliendo la guía
const testimoniesDB = [
  {
    id: 1,
    name: "María Delgado",
    city: "Bogotá, Colombia",
    testimony:
      "Dios ha sido fiel en este tiempo. Encontré paz en Su palabra cuando más lo necesitaba.",
  },
];
const prayersDB = [];

setInterval(
  () => {
    prayersDB.length = 0; // Vacía el arreglo manteniendo la referencia 'const'
    console.log("🧹 Mantenimiento automático: El registro de oraciones ha sido vaciado para liberar memoria RAM.",);
  }, 24 * 60 * 60 * 1000,
);

// --- SERVIR ARCHIVOS ESTÁTICOS (FRONTEND) ---
// Esto le dice a Express que todo lo que esté en la carpeta 'public' es público
app.use(express.static(path.join(__dirname, "public")));

// --- ENDPOINTS DE LA API (REST) ---

// 1. Obtener todos los testimonios de forma dinámica [cite: 43]
app.get("/api/testimonies", (req, res) => {
  res.json(testimoniesDB);
});

// 2. Guardar un nuevo testimonio [cite: 16, 26]
app.post("/api/testimonies", (req, res) => {
  const { name, city, testimony } = req.body;

  // Validación básica del lado del servidor
  if (!name || !city || !testimony) {
    return res
      .status(400)
      .json({ status: "error", message: "Todos los campos son obligatorios." });
  }

  const newTestimony = {
    id: testimoniesDB.length + 1,
    name: name.trim(),
    city: city.trim(),
    testimony: testimony.trim(),
  };

  // Insertar al inicio para que se vea de primero en la web [cite: 43]
  testimoniesDB.unshift(newTestimony);

  res.status(201).json({
    status: "success",
    message: "¡Testimonio publicado con éxito!",
    data: newTestimony,
  });
});

// 3. Guardar una petición de oración (No se muestra públicamente por privacidad)
app.post("/api/prayers", (req, res) => {
  const { name, city, email, prayer } = req.body;

  if (!city || !prayer) {
    return res
      .status(400)
      .json({
        status: "error",
        message: "La ciudad y la petición son obligatorias.",
      });
  }

  const newPrayer = {
    id: prayersDB.length + 1,
    name: name ? name.trim() : "Anónimo",
    city: city.trim(),
    email: email ? email.trim() : "No proporcionado",
    prayer: prayer.trim(),
  };

  prayersDB.push(newPrayer);

  res.status(201).json({
    status: "success",
    message: "Hemos recibido tu petición. Estaremos orando por ti.",
  });
});

// Redirección por defecto: Cualquier otra ruta carga el index.html
app.get("*", (path, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
