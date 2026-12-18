const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "../frontend")));

app.get("/api/estado", (req, res) => {
  res.json({
    ok: true,
    modo: "demostracion",
    conectado: false,
    mensaje: "Servidor activo. El robot no está conectado."
  });
});

app.post("/api/comando", (req, res) => {
  const { comando } = req.body || {};
  const permitidos = ["adelante", "atras", "izquierda", "derecha", "detener"];

  if (!permitidos.includes(comando)) {
    return res.status(400).json({ok: false, mensaje: "Comando inválido."});
  }

  console.log("Comando recibido en modo demostración:", comando);
  res.json({
    ok: true,
    modo: "demostracion",
    comando,
    mensaje: `El servidor recibió el comando: ${comando}. No se envió al robot.`
  });
});

app.listen(PORT, () => {
  console.log(`Servidor YoLo disponible en http://localhost:${PORT}`);
  console.log("Modo demostración: no hay conexión MQTT ni control físico.");
});
