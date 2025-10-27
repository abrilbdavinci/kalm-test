import { createApp } from 'vue';
import App from './App.vue';
import router from './router'; // <-- 1. Importar el router

// Si estás usando Tailwind CSS, podrías tener una importación aquí
// import './assets/main.css' 

const app = createApp(App);

// 2. Usar el router en la aplicación de Vue
app.use(router);

// 3. Montar la aplicación
app.mount('#app'); 