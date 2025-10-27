<template>
  <div id="app" class="min-h-screen bg-gray-50 font-sans">
    <header class="bg-indigo-600 shadow-md">
      <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <router-link to="/" class="text-white text-2xl font-bold tracking-tight hover:text-indigo-200 transition duration-150">
          🧪 Plataforma de Tests
        </router-link>
        <div class="space-x-4">
          <router-link to="/resultados" class="text-white hover:text-indigo-200 transition duration-150 p-2 rounded-md">
            Mis Resultados
          </router-link>
          <!-- Asumiendo que usaremos un estado simple de sesión por ahora -->
          <router-link to="/login" class="bg-white text-indigo-600 px-4 py-2 rounded-full font-medium hover:bg-indigo-100 transition duration-150 shadow-lg">
            Iniciar Sesión / Registrarse
          </router-link>
        </div>
      </nav>
    </header>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <!-- Aquí se renderizará la vista actual según la ruta -->
      <router-view></router-view>
    </main>

    <footer class="mt-12 py-4 text-center text-sm text-gray-500 border-t">
      © {{ new Date().getFullYear() }} Plataforma de Tests. Desarrollado con Vue 3.
    </footer>
  </div>
</template>

<script setup>
// En Vue 3 Composition API con script setup, no se necesita código explícito aquí
// a menos que se use lógica de estado global (como Pinia para la autenticación)
// o se definan variables reactivas.
</script>

<style>
/* Estilo básico de la fuente y enlaces activos para router-link */
#app {
  font-family: 'Inter', sans-serif;
}
.router-link-active {
  /* Estilo para el enlace de la página actual */
  font-weight: 600;
}
</style>
