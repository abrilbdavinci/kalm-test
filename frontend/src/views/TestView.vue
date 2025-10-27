<template>
    <div class="test-view">
      <h2 v-if="test">{{ test.title }}</h2>
      <p v-if="test">{{ test.description }}</p>
   
      <div v-if="currentQuestionIndex < test.questions.length">
        <Question
          :question="test.questions[currentQuestionIndex]"
          @option-selected="handleOptionSelected"
        />
        <p>Pregunta {{ currentQuestionIndex + 1 }} de {{ test.questions.length }}</p>
      </div>
   
      <div v-else>
        <ResultDisplay :resultKey="finalResult" v-if="finalResult" />
        <p v-else>Calculando resultado...</p>
      </div>
    </div>
  </template>
   
  <script setup>
  import { ref, onMounted } from 'vue';
  import { useRoute } from 'vue-router';
  // NOTA: Se asume que 'services/api' está en el mismo nivel o el path es correcto
  import apiService from '../services/api'; // Corregido: Importación por defecto
  import Question from '../components/Question.vue';
  import ResultDisplay from '../components/ResultDisplay.vue';
   
  const route = useRoute();
  const test = ref(null);
  const currentQuestionIndex = ref(0);
  const userResponses = ref([]);
  // finalResult ahora guarda la clave de resultado (e.g., 'grasa', 'seco')
  const finalResult = ref(null); 
   
  onMounted(async () => {
    try {
      const key = route.params.key;
      // Llama al nuevo método getTestByKey()
      const response = await apiService.getTestByKey(key);
      // Asumimos que la respuesta es directamente el objeto test
      test.value = response; 
    } catch (error) {
      console.error('Error al cargar el test:', error);
    }
  });
   
  // Lógica de cálculo de resultado... (se mantiene igual)
  const calculateFinalResult = () => {
    const scores = {};
    userResponses.value.forEach(res => {
      scores[res.scoreKey] = (scores[res.scoreKey] || 0) + 1;
    });
   
    let resultKey = '';
    let maxScore = -1;
    for (const key in scores) {
      if (scores[key] > maxScore) {
        maxScore = scores[key];
        resultKey = key;
      }
    }
    return resultKey;
  };
   
  // Maneja la selección de una opción
  const handleOptionSelected = async (response) => {
    userResponses.value.push(response);
   
    if (currentQuestionIndex.value < test.value.questions.length - 1) {
      currentQuestionIndex.value++;
    } else {
      // Fin del test
      const calculatedResult = calculateFinalResult();
      
      // Preparar y enviar el resultado al backend (POST /resultados)
      const resultData = {
        testKey: test.value.key,
        testTitle: test.value.title,
        respuestas: userResponses.value.map(res => ({
          preguntaId: res.questionId,
          opcionElegidaId: res.optionId,
          scoreKey: res.scoreKey
        })),
        resultadoFinal: calculatedResult,
        // NOTA: En un caso real, el usuarioId se obtiene del contexto de autenticación
      };
   
      try {
        // Llama al nuevo método saveTestResult()
        await apiService.saveTestResult(resultData);
        finalResult.value = calculatedResult; // Actualiza la UI y muestra el ResultDisplay
        
        // Opcional: Redirigir a la vista de resultados
        // router.push({ name: 'Resultados', params: { resultKey: calculatedResult } }); 
      } catch (error) {
        console.error('Error al guardar el resultado:', error);
      }
    }
  };
  </script>