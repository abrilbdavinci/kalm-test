import Test from "../models/Test.js";

const TestController = {
  // Obtener todos los tests disponibles (solo key, title y description)
  obtenerTodos: async (req, res) => {
    /* Lógica para buscar y devolver una lista de tests (ej: piel, cabello) */
  },

  // Obtener un test específico por su 'key' (ej: /tests/piel)
  obtenerPorKey: async (req, res) => {
    /* Lógica para buscar el test completo por su 'key' (ej: req.params.key) */
  },
};

export default TestController;