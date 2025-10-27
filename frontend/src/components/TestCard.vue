<template>
    <div class="bg-white border border-gray-200 rounded-xl shadow-lg hover:shadow-xl transition duration-300 transform hover:scale-[1.02] p-6 flex flex-col justify-between">
      <div>
        <h3 class="text-xl font-semibold text-gray-800 mb-2">{{ test.title }}</h3>
        <p class="text-gray-500 mb-4">{{ test.description || 'Evalúa tu tipo de... para obtener recomendaciones personalizadas.' }}</p>
      </div>
      
      <router-link 
        :to="`/test/${test.key}`" 
        class="inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-full shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 mt-4 self-start"
      >
        Comenzar Test ({{ test.key.toUpperCase() }}) 
        <svg class="ml-2 -mr-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
      </router-link>
    </div>
  </template>
  
  <script setup>
  import { defineProps } from 'vue';
  
  // Definición de las props que recibirá el componente
  const props = defineProps({
    test: {
      type: Object,
      required: true,
      default: () => ({ 
        key: 'default', 
        title: 'Título del Test', 
        description: 'Descripción predeterminada del test.' 
      })
    }
  });
  
  // El objeto 'test' se espera que contenga al menos { key: string, title: string, description: string }
  </script>
  