<template>
    <div class="resultados-view">
      <h1 class="text-3xl font-bold text-gray-900 mb-8 border-b pb-2">📋 Mi Historial de Resultados</h1>
   
      <div v-if="loading" class="text-center py-10 text-lg text-indigo-600">
        Cargando resultados...
      </div>
      
      <div v-else-if="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
        <strong class="font-bold">Error:</strong>
        <span class="block sm:inline"> {{ error }}. Asegúrate de haber iniciado sesión.</span>
      </div>
   
      <div v-else-if="results.length === 0" class="text-center py-10 bg-white p-6 rounded-xl shadow-inner border border-dashed">
        <p class="text-xl text-gray-600 mb-4">Aún no has completado ningún test.</p>
        <router-link to="/" class="text-indigo-600 font-medium hover:text-indigo-500">
          Comienza a tomar un test ahora.
        </router-link>
      </div>
   
      <div v-else class="space-y-6">
        <div v-for="(result, index) in results" :key="index" class="bg-white p-6 rounded-xl shadow-lg border-l-4 border-indigo-500">
          <div class="flex justify-between items-start mb-2">
            <h2 class="text-2xl font-semibold text-gray-800">{{ result.testTitle }}</h2>
            <span class="text-sm font-medium text-gray-500">{{ formatDate(result.fechaRealizacion) }}</span>
          </div>
          
          <p class="text-gray-600 mb-4">
            Resultado Final: 
            <span class="text-indigo-700 font-extrabold text-xl ml-1">{{ result.resultadoFinal.toUpperCase() }}</span>
          </p>
   
          <details class="mt-4 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition">
            <summary class="font-medium text-gray-700">Ver Respuestas Detalladas</summary>
            <ul class="list-disc pl-5 mt-2 text-sm text-gray-600">
              <li>Total de respuestas: {{ result.respuestas ? result.respuestas.length : 'N/A' }}</li>
              <li>Test Key: {{ result.testKey }}</li>
            </ul>
          </details>
        </div>
      </div>
    </div>
  </template>
   
  <script setup>
  import { ref, onMounted } from 'vue';
  import apiService from '../services/api'; // ✅ Importación por defecto correcta
   
  const results = ref([]);
  const loading = ref(true);
  const error = ref(null);
   
  onMounted(async () => {
    try {
      // Llama al método específico del servicio
      const response = await apiService.getUserResults(); 
      // Asumimos que la respuesta es directamente el array de resultados
      results.value = response; 
    } catch (err) {
      error.value = 'No se pudo obtener el historial de resultados. (¿Falta autenticación?)';
      console.error(err);
    } finally {
      loading.value = false;
    }
  });
   
  const formatDate = (dateString) => {
    if (!dateString) return 'Fecha Desconocida';
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    // Aseguramos que el string se convierte a objeto Date
    return new Date(dateString).toLocaleDateString('es-ES', options);
  };
  </script>