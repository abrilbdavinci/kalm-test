import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import TestView from '../views/TestView.vue';
import Resultados from '../views/Resultados.vue';
// import Login from '../views/Login.vue'; // Si usas autenticación

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/test/:key', // Ruta dinámica para cargar tests por su key (ej: /test/piel)
    name: 'Test',
    component: TestView,
    props: true
  },
  {
    path: '/resultados',
    name: 'Resultados',
    component: Resultados
    // meta: { requiresAuth: true } // Opcional: Proteger la ruta
  },
  // { path: '/login', name: 'Login', component: Login } // Opcional
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;