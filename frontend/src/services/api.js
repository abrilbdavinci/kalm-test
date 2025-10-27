/**
 * @fileoverview Servicio para la gestión de peticiones a la API del backend.
 * Utiliza fetch para interactuar con los endpoints que manejan las colecciones de MongoDB.
 */

// Define la URL base de tu API. Asegúrate de que coincida con la dirección de tu backend.
// Ejemplo: 'http://localhost:5000/api/v1' o '/api/v1' si usas un proxy
const BASE_URL = 'http://localhost:3000'; 

/**
 * Función genérica para manejar peticiones fetch, incluyendo la gestión de errores.
 * @param {string} url - URL del endpoint.
 * @param {object} options - Opciones de la petición fetch (method, headers, body, etc.).
 * @returns {Promise<object>} - Promesa que resuelve con los datos de la respuesta.
 */
const _fetchApi = async (url, options = {}) => {
  try {
    const response = await fetch(`${BASE_URL}${url}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        // Aquí puedes incluir el token de autorización si lo tienes (e.g., localStorage.getItem('token'))
        // 'Authorization': `Bearer ${localStorage.getItem('token')}`,
        ...options.headers,
      },
    });

    // Manejo de errores HTTP (códigos 4xx y 5xx)
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: response.statusText }));
      throw new Error(errorData.message || `Error en la petición: ${response.status}`);
    }

    // Devuelve el JSON de la respuesta. Si la respuesta es 204 (No Content), devuelve un objeto vacío.
    return response.status === 204 ? {} : await response.json();

  } catch (error) {
    console.error("Error en _fetchApi:", error);
    // Vuelve a lanzar el error para que pueda ser manejado por el componente que llama
    throw error; 
  }
};


// -------------------------------------------------------------
// Definición del apiService que exportaremos
// -------------------------------------------------------------

/**
 * Servicio que contiene métodos para interactuar con los diferentes endpoints de la API.
 * Asume que tienes endpoints como /items, /items/:id, etc.
 * Reemplaza 'items' por el nombre de tu colección (e.g., 'productos', 'usuarios').
 */
// frontend/src/services/api.js

// ... (Keep the existing structure: BASE_URL, _fetchApi, and CRUD genéricos)

const apiService = {

    // --- MÉTODOS CRUD GENÉRICOS (Mantener estos) ---
    getAll: (collection) => _fetchApi(`/${collection}`),
    getById: (collection, id) => _fetchApi(`/${collection}/${id}`),
    create: (collection, data) => _fetchApi(`/${collection}`, { method: 'POST', body: JSON.stringify(data) }),
    // ... otros: update, remove
  
    // --- MÉTODOS ESPECÍFICOS PARA VISTAS (¡Asegúrate de que existan!) ---
  
    /**
     * Home.vue llama a este método. Obtiene la lista de todos los tests.
     * Llama a GET /tests
     */
    getTests: async () => {
      // Reutiliza la función genérica para la colección 'tests'
      return apiService.getAll('tests');
    },
  
    /**
     * TestView.vue llama a este método. Obtiene un test específico por su 'key'.
     * Llama a GET /tests/:key
     */
    getTestByKey: async (key) => {
      // Usa _fetchApi directamente para una ruta por clave
      return _fetchApi(`/tests/${key}`);
    },
  
    /**
     * TestView.vue llama a este método al finalizar. Guarda el resultado.
     * Llama a POST /resultados
     */
    saveTestResult: async (resultData) => {
      // Reutiliza la función genérica para la colección 'resultados'
      return apiService.create('resultados', resultData);
    },
  
    /**
     * Resultados.vue llama a este método. Obtiene el historial del usuario.
     * Llama a GET /resultados
     */
    getUserResults: async () => {
      return apiService.getAll('resultados');
    },
  };
  

// Exportamos el servicio para que pueda ser importado y utilizado en los componentes
export default apiService;