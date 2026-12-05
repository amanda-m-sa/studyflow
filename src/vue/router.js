/**
 * [VUE.JS] Navegação da SPA com Vue Router.
 * Usa hash history (#/rota) para funcionar também em hospedagem
 * estática como o GitHub Pages, sem configuração de servidor.
 *
 * Rotas marcadas com "React" renderizam componentes React.
 */
import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import DisciplinasView from './views/DisciplinasView.vue'
import TarefasView from './views/TarefasView.vue'
import PomodoroView from './views/PomodoroView.vue'
import PainelView from './views/PainelView.vue'

const routes = [
  { path: '/', name: 'inicio', component: HomeView, meta: { titulo: 'Início' } },
  { path: '/disciplinas', name: 'disciplinas', component: DisciplinasView, meta: { titulo: 'Disciplinas', framework: 'Vue' } },
  { path: '/tarefas', name: 'tarefas', component: TarefasView, meta: { titulo: 'Tarefas', framework: 'Vue' } },
  { path: '/pomodoro', name: 'pomodoro', component: PomodoroView, meta: { titulo: 'Pomodoro', framework: 'React' } },
  { path: '/painel', name: 'painel', component: PainelView, meta: { titulo: 'Painel', framework: 'React' } },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

router.afterEach((to) => {
  document.title = `${to.meta.titulo ?? 'StudyFlow'} · StudyFlow`
})

export default router
