import express from 'express';
import TestController from '../controllers/TestController.js';

const router = express.Router();

router.get('/', TestController.obtenerTodos); // GET /api/tests
router.get('/:key', TestController.obtenerPorKey); // GET /api/tests/piel

export default router;