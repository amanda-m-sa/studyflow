<!--
  ============================================================
  [VUE.JS] FUNCIONALIDADE: LISTA DE TAREFAS
  ============================================================
  - Adicionar, concluir e remover tarefas.
  - Filtros por status, disciplina e busca por texto (computed).
  - Ordenação: pendentes primeiro, depois prioridade e prazo.
  ============================================================
-->
<template>
  <section>
    <PageHeader titulo="Tarefas" descricao="Organize o que precisa ser feito em cada disciplina.">
      <span class="pequeno">{{ pendentes }} pendente(s) · {{ state.tarefas.length - pendentes }} concluída(s)</span>
    </PageHeader>

    <TarefaForm :disciplinas="state.disciplinas" @criar="adicionarTarefa" />

    <div class="filtros">
      <div class="segmentado" role="group" aria-label="Filtrar por status">
        <button
          v-for="op in opcoesStatus"
          :key="op.valor"
          :class="{ ativo: filtroStatus === op.valor }"
          @click="filtroStatus = op.valor"
        >
          {{ op.rotulo }}
        </button>
      </div>
      <select v-model="filtroDisciplina" aria-label="Filtrar por disciplina">
        <option value="">Todas as disciplinas</option>
        <option v-for="d in state.disciplinas" :key="d.id" :value="d.id">{{ d.nome }}</option>
      </select>
      <input v-model="busca" type="search" placeholder="Buscar tarefa..." aria-label="Buscar tarefa" />
    </div>

    <TransitionGroup v-if="filtradas.length" name="lista" tag="ul" class="card lista-tarefas">
      <TarefaItem
        v-for="t in filtradas"
        :key="t.id"
        :tarefa="t"
        :disciplina="porId[t.disciplinaId]"
        @alternar="alternarTarefa"
        @remover="removerTarefa"
      />
    </TransitionGroup>
    <p v-else class="card vazio">Nenhuma tarefa encontrada com esses filtros.</p>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useStore } from '../useStore'
import { adicionarTarefa, alternarTarefa, removerTarefa } from '../../shared/store'
import PageHeader from '../components/PageHeader.vue'
import TarefaForm from '../components/TarefaForm.vue'
import TarefaItem from '../components/TarefaItem.vue'

const state = useStore()

const filtroStatus = ref('todas')
const filtroDisciplina = ref('')
const busca = ref('')

const opcoesStatus = [
  { valor: 'todas', rotulo: 'Todas' },
  { valor: 'pendentes', rotulo: 'Pendentes' },
  { valor: 'concluidas', rotulo: 'Concluídas' },
]

const porId = computed(() => Object.fromEntries(state.value.disciplinas.map((d) => [d.id, d])))
const pendentes = computed(() => state.value.tarefas.filter((t) => !t.concluida).length)

const pesoPrioridade = { alta: 0, media: 1, baixa: 2 }

const filtradas = computed(() => {
  const termo = busca.value.trim().toLowerCase()
  return state.value.tarefas
    .filter((t) => filtroStatus.value === 'todas' || (filtroStatus.value === 'concluidas') === t.concluida)
    .filter((t) => !filtroDisciplina.value || t.disciplinaId === filtroDisciplina.value)
    .filter((t) => !termo || t.titulo.toLowerCase().includes(termo))
    .sort(
      (a, b) =>
        a.concluida - b.concluida ||
        pesoPrioridade[a.prioridade] - pesoPrioridade[b.prioridade] ||
        (a.prazo || '9999').localeCompare(b.prazo || '9999'),
    )
})
</script>
