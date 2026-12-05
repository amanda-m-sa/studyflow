<!--
  ============================================================
  [VUE.JS] FUNCIONALIDADE: GERENCIAMENTO DE DISCIPLINAS (CRUD)
  ============================================================
  - Criar, editar e remover disciplinas.
  - Componentes: PageHeader, DisciplinaForm, DisciplinaCard.
  - Estado: lê do store compartilhado (useStore) e chama ações.
  ============================================================
-->
<template>
  <section>
    <PageHeader
      titulo="Disciplinas"
      descricao="Cadastre as matérias que você está estudando e defina uma meta semanal."
    />

    <div class="duas-colunas">
      <DisciplinaForm :disciplina="emEdicao" @salvar="salvar" @cancelar="emEdicao = null" />

      <div>
        <p v-if="!state.disciplinas.length" class="card vazio">Nenhuma disciplina cadastrada ainda.</p>
        <TransitionGroup name="lista" tag="div" class="lista-cards">
          <DisciplinaCard
            v-for="d in state.disciplinas"
            :key="d.id"
            :disciplina="d"
            :total="contagem[d.id]?.total ?? 0"
            :concluidas="contagem[d.id]?.concluidas ?? 0"
            @editar="emEdicao = $event"
            @remover="remover"
          />
        </TransitionGroup>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useStore } from '../useStore'
import { adicionarDisciplina, editarDisciplina, removerDisciplina } from '../../shared/store'
import PageHeader from '../components/PageHeader.vue'
import DisciplinaForm from '../components/DisciplinaForm.vue'
import DisciplinaCard from '../components/DisciplinaCard.vue'

const state = useStore()
const emEdicao = ref(null)

// Conta tarefas totais/concluídas por disciplina
const contagem = computed(() => {
  const mapa = {}
  for (const t of state.value.tarefas) {
    mapa[t.disciplinaId] ??= { total: 0, concluidas: 0 }
    mapa[t.disciplinaId].total++
    if (t.concluida) mapa[t.disciplinaId].concluidas++
  }
  return mapa
})

function salvar(dados) {
  if (emEdicao.value) {
    editarDisciplina(emEdicao.value.id, { ...dados, nome: dados.nome.trim() })
    emEdicao.value = null
  } else {
    adicionarDisciplina(dados)
  }
}

function remover(d) {
  if (confirm(`Remover "${d.nome}"? As tarefas e sessões dessa disciplina também serão apagadas.`)) {
    if (emEdicao.value?.id === d.id) emEdicao.value = null
    removerDisciplina(d.id)
  }
}
</script>
