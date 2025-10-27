// routes/index.js
import express from 'express';
import testRoutes from './TestRoutes.js';
import usuarioRoutes from './UsuarioRoutes.js';
import resultadoTestRoutes from './ResultadoTestRoutes.js';

const router = express.Router();

// Montar rutas
router.use('/tests', testRoutes);
router.use('/usuarios', usuarioRoutes);
router.use('/resultados', resultadoTestRoutes);

// Se eliminan rutas no relevantes de la estructura inicial (Ingrediente, Receta, Region)
// Si fueran necesarias, se mantendrían con su estructura.

export default router;