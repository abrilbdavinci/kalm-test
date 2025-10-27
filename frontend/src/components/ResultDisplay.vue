<template>
    <div class="result-display">
      <h3>¡Test Finalizado!</h3>
      <p>Tu resultado indica que tienes un tipo de piel/cabello:</p>
      <h1 class="final-type">{{ displayResult }}</h1>
    </div>
  </template>
  
  <script setup>
  import { defineProps, computed } from 'vue';
  
  const props = defineProps({
    result: {
      type: String, // La scoreKey final (ej: "grasa", "normal")
      required: true
    }
  });
  
  // Para mostrar el resultado con la primera letra en mayúscula
  const displayResult = computed(() => {
    if (!props.result) return '';
    return props.result.charAt(0).toUpperCase() + props.result.slice(1);
  });
  </script>