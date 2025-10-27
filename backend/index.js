import express from "express";
import chalk from "chalk";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

// ----------------------------------------------------------------------
// Importa todos los modelos para registrar esquemas
// Se asumen los nombres de los archivos según la estructura proporcionada
import './models/Usuario.js'; // El modelo de Usuario proporcionado es 'User'
import './models/Test.js';
import './models/ResultadoTest.js';
// ----------------------------------------------------------------------

// Importar rutas
import routerApi from "./routes/index.js";

dotenv.config();

const PORT = process.env.PORT || 3000;
const DB_URI = process.env.MONGODB_URI;

console.log(`DB_URI cargada: ${DB_URI ? '¡Correcta!' : '¡Error: undefined!'}`);

const app = express();

// Conexión a MongoDB
mongoose
  .connect(DB_URI)
  .then(() => console.log(chalk.green("Conexión con MongoDB exitosa")))
  .catch((error) => console.error(chalk.red("Error al conectar a MongoDB:", error)));

// Middlewares
app.use(cors());
app.use(express.json()); // Para manejar JSON en el body de las peticiones
app.use(express.urlencoded({ extended: true })); // Para manejar datos de formularios (si aplica)

// Configuración de rutas estáticas
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// Esto sirve si tienes una carpeta 'public' con archivos estáticos (ej: frontend, imágenes)
app.use(express.static(path.join(__dirname, "public")));

// Montar rutas
// Asegúrate de que 'routerApi' esté configurado para manejar las rutas
// de tests (obtener tests, guardar resultados) y autenticación (usuarios)
app.use("/", routerApi); 

// Iniciar servidor
app.listen(PORT, () => {
  console.log(chalk.green(`🚀 Servidor Web corriendo en http://localhost:${PORT}`));
});