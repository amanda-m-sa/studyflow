<!--
  [VUE.JS] Card reutilizável que exibe uma disciplina.
  Recebe dados por props e emite eventos de editar/remover.
-->
<template>
  <article class="card disciplina" :style="{ borderLeftColor: disciplina.cor }">
    <div class="disciplina-topo">
      <h3><span class="bolinha" :style="{ background: disciplina.cor }"></span>{{ disciplina.nome }}</h3>
      <div class="acoes-icone">
        <button class="icone" title="Editar" @click="$emit('editar', disciplina)">✏️</button>
        <button class="icone" title="Remover" @click="$emit('remover', disciplina)">🗑️</button>
      </div>
    </div>
    <p class="muted">Meta: {{ disciplina.metaHorasSemana }} h/semana</p>
    <div class="barra"><div class="barra-preenchida" :style="{ width: progresso + '%', background: disciplina.cor }"></div></div>
    <p class="pequeno">{{ concluidas }} de {{ total }} tarefas concluídas</p>
  </article>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  disciplina: { type: Object, required: true },
  total: { type: Number, default: 0 },
  concluidas: { type: Number, default: 0 },
})
defineEmits(['editar', 'remover'])

const progresso = computed(() => (props.total ? Math.round((props.concluidas / props.total) * 100) : 0))
</script>
