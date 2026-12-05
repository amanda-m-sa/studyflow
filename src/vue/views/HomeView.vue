<!--
  [VUE.JS] Página inicial.
  Mostra um resumo do estado atual (computed) e atalhos para
  todas as funcionalidades.
-->
<template>
  <section>
    <div class="hero card">
      <div>
        <h1>Organize seus estudos em um só lugar</h1>
        <p class="muted">
          Cadastre disciplinas, controle tarefas e prazos, estude com a técnica Pomodoro
          e acompanhe seu progresso semanal.
        </p>
        <div class="hero-acoes">
          <router-link to="/tarefas" class="btn">Ver tarefas</router-link>
          <router-link to="/pomodoro" class="btn btn-sec">Começar a estudar</router-link>
        </div>
      </div>
      <div class="hero-resumo">
        <div class="mini-stat"><strong>{{ state.disciplinas.length }}</strong><span>disciplinas</span></div>
        <div class="mini-stat"><strong>{{ pendentes }}</strong><span>tarefas pendentes</span></div>
        <div class="mini-stat"><strong>{{ minutosHoje }}</strong><span>min estudados hoje</span></div>
      </div>
    </div>

    <div class="grid-cards">
      <router-link v-for="f in funcionalidades" :key="f.to" :to="f.to" class="card feature">
        <div class="feature-icone">{{ f.icone }}</div>
        <h3>{{ f.titulo }}</h3>
        <p class="muted">{{ f.texto }}</p>
      </router-link>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from '../useStore'

const state = useStore()

const pendentes = computed(() => state.value.tarefas.filter((t) => !t.concluida).length)
const minutosHoje = computed(() => {
  const hoje = new Date().toDateString()
  return state.value.sessoes
    .filter((s) => new Date(s.data).toDateString() === hoje)
    .reduce((soma, s) => soma + s.minutos, 0)
})

const funcionalidades = [
  { to: '/disciplinas', icone: '📚', titulo: 'Disciplinas', framework: 'Vue', texto: 'Cadastre, edite e remova matérias com metas semanais de estudo.' },
  { to: '/tarefas', icone: '✅', titulo: 'Tarefas', framework: 'Vue', texto: 'Crie tarefas com prazo e prioridade, filtre e marque como concluídas.' },
  { to: '/pomodoro', icone: '⏱️', titulo: 'Pomodoro', framework: 'React', texto: 'Cronômetro de foco e pausa que registra o tempo estudado por disciplina.' },
  { to: '/painel', icone: '📊', titulo: 'Painel', framework: 'React', texto: 'Gráficos de progresso semanal, metas e histórico de sessões.' },
]
</script>
