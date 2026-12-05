<!--
  [VUE.JS] Item reutilizável da lista de tarefas.
  Exibe checkbox, prioridade, disciplina e prazo (com destaque se atrasada).
-->
<template>
  <li :class="['tarefa', { feita: tarefa.concluida }]">
    <input type="checkbox" :checked="tarefa.concluida" :aria-label="'Concluir ' + tarefa.titulo" @change="$emit('alternar', tarefa.id)" />
    <div class="tarefa-info">
      <span class="tarefa-titulo">{{ tarefa.titulo }}</span>
      <span class="tarefa-meta">
        <span v-if="disciplina" class="chip" :style="{ background: disciplina.cor + '22', color: disciplina.cor }">{{ disciplina.nome }}</span>
        <span :class="['chip', 'prio-' + tarefa.prioridade]">{{ rotuloPrioridade }}</span>
        <span v-if="tarefa.prazo" :class="['pequeno', { atrasada }]">📅 {{ prazoFormatado }}{{ atrasada ? ' · atrasada' : '' }}</span>
      </span>
    </div>
    <button class="icone" title="Remover" @click="$emit('remover', tarefa.id)">🗑️</button>
  </li>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  tarefa: { type: Object, required: true },
  disciplina: { type: Object, default: null },
})
defineEmits(['alternar', 'remover'])

const rotuloPrioridade = computed(() => ({ alta: 'Alta', media: 'Média', baixa: 'Baixa' })[props.tarefa.prioridade])
const prazoFormatado = computed(() => props.tarefa.prazo.split('-').reverse().join('/'))
const atrasada = computed(() => {
  if (!props.tarefa.prazo || props.tarefa.concluida) return false
  return props.tarefa.prazo < new Date().toISOString().slice(0, 10)
})
</script>
