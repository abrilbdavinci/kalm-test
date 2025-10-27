<template>
    <div class="home">
      <h1>Tests Disponibles</h1>
      <div v-if="loading">Cargando tests...</div>
      <div v-else-if="error">{{ error }}</div>
      <div v-else class="test-list">
        <TestCard v-for="test in tests" :key="test.key" :test="test" />
      </div>
    </div>
  </template>
   
  <script setup>
  import { ref, onMounted } from 'vue';
  import apiService from '../services/api'; // Corregido: Importación por defecto
  import TestCard from '../components/TestCard.vue';
   
  const tests = ref([]);
  const loading = ref(true);
  const error = ref(null);
   
  onMounted(async () => {
    try {
      // Llama al nuevo método getTests() del servicio
      const response = await apiService.getTests();
      // Asumimos que la respuesta es directamente el array de tests.
      tests.value = response; 
    } catch (err) {
      error.value = 'No se pudieron cargar los tests.';
      console.error(err);
    } finally {
      loading.value = false;
    }
  });
  </script>