import express from 'express';
import UsuarioController from '../controllers/UsuarioController.js';

const router = express.Router();

router.post('/registro', UsuarioController.crear); // POST /api/usuarios/registro
router.post('/login', UsuarioController.login); // POST /api/usuarios/login
router.get('/:id', UsuarioController.obtenerPorId); // GET /api/usuarios/:id (o /api/usuarios/perfil con middleware)

export default router;