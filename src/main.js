/**
 * Ponto de entrada da aplicação.
 * A "casca" da SPA (layout, menu e rotas) é feita em VUE.JS.
 * As páginas Pomodoro e Painel são componentes REACT montados
 * dentro das rotas Vue através do componente ReactIsland.vue.
 */
import { createApp } from 'vue'
import App from './vue/App.vue'
import router from './vue/router'
import './styles/global.css'

createApp(App).use(router).mount('#app')
