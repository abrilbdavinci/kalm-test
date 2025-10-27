<template>
    <div class="question-container">
      <p class="question-text"><strong>{{ question.text }}</strong></p>
      <div class="options">
        <button 
          v-for="option in question.options" 
          :key="option._id.$oid" 
          @click="selectOption(option)"
          class="option-button"
        >
          {{ option.text }}
        </button>
      </div>
    </div>
  </template>
  
  <script setup>
  import { defineProps, defineEmits } from 'vue';
  
  const props = defineProps({
    question: {
      type: Object,
      required: true
    }
  });
  
  const emit = defineEmits(['option-selected']);
  
  const selectOption = (option) => {
    const response = {
      questionId: props.question._id.$oid,
      optionId: option._id.$oid,
      scoreKey: option.scoreKey
    };
    emit('option-selected', response);
  };
  </script>