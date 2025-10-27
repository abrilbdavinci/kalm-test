<template>
    <div class="login-view flex justify-center items-center pt-10">
      <div class="w-full max-w-md bg-white p-8 border border-gray-200 rounded-xl shadow-2xl">
        
        <h2 class="text-3xl font-extrabold text-gray-900 text-center mb-6">
          {{ isLogin ? 'Iniciar Sesión' : 'Crear Cuenta' }}
        </h2>
        
        <form @submit.prevent="handleSubmit">
          <!-- Campo de Nombre (solo en Registro) -->
          <div v-if="!isLogin" class="mb-4">
            <label for="name" class="block text-sm font-medium text-gray-700">Nombre</label>
            <input v-model="name" type="text" id="name" required class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
          </div>
  
          <!-- Campo de Email -->
          <div class="mb-4">
            <label for="email" class="block text-sm font-medium text-gray-700">Correo Electrónico</label>
            <input v-model="email" type="email" id="email" required class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
          </div>
  
          <!-- Campo de Contraseña -->
          <div class="mb-6">
            <label for="password" class="block text-sm font-medium text-gray-700">Contraseña</label>
            <input v-model="password" type="password" id="password" required class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
          </div>
  
          <!-- Mensaje de Error (si existe) -->
          <p v-if="errorMessage" class="text-red-600 text-sm mb-4 text-center">{{ errorMessage }}</p>
  
          <!-- Botón de Envío -->
          <button 
            type="submit" 
            :disabled="loading"
            class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 disabled:opacity-50"
          >
            <span v-if="loading">Cargando...</span>
            <span v-else>{{ isLogin ? 'Ingresar' : 'Registrarse' }}</span>
          </button>
        </form>
  
        <!-- Alternar entre Login y Registro -->
        <div class="mt-6 text-center">
          <button @click="isLogin = !isLogin" class="text-sm font-medium text-indigo-600 hover:text-indigo-500">
            {{ isLogin ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia Sesión' }}
          </button>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue';
  import  apiService  from './services/api';
  import { useRouter } from 'vue-router';
  
  const router = useRouter();
  
  // Estados del formulario
  const isLogin = ref(true); // Controla si estamos en modo Login o Registro
  const name = ref('');
  const email = ref('');
  const password = ref('');
  const loading = ref(false);
  const errorMessage = ref('');
  
  // Función de manejo del envío del formulario
  const handleSubmit = async () => {
    loading.value = true;
    errorMessage.value = '';
  
    const endpoint = isLogin.value ? '/usuarios/login' : '/usuarios/registro';
    const userData = { email: email.value, password: password.value };
    if (!isLogin.value) {
      userData.nombre = name.value;
    }
  
    try {
      // La función del servicio debe estar implementada para POST /usuarios/login o /usuarios/registro
      // const response = await apiService.post(endpoint, userData);
      
      // Simulación de éxito
      console.log('Autenticación exitosa. Se redirigirá a la Home.');
  
      // Aquí deberías guardar el token JWT en localStorage o Pinia
      // Luego redirigir al usuario
      router.push({ name: 'Home' }); 
  
    } catch (error) {
      console.error('Error de autenticación:', error);
      errorMessage.value = isLogin.value 
        ? 'Credenciales incorrectas o error en el servidor.' 
        : 'Error al crear la cuenta. Inténtalo de nuevo.';
    } finally {
      loading.value = false;
    }
  };
  </script>
  