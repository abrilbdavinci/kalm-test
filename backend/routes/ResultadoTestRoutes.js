import express from 'express';
import ResultadoTestController from '../controllers/ResultadoTestController.js';
// Importar middleware de autenticación si se usa
// import { verificarToken } from '../middleware/auth.js'; 

const router = express.Router();

// Guardar un resultado (se recomienda usar middleware de autenticación)
router.post('/', /* verificarToken, */ ResultadoTestController.guardarResultado); 
// Obtener resultados del usuario autenticado
router.get('/', /* verificarToken, */ ResultadoTestController.obtenerResultadosPorUsuario);
router.get('/:id', ResultadoTestController.obtenerPorId);

export default router;