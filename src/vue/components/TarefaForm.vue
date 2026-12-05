<!--
  [VUE.JS] Formulário de nova tarefa.
  Usa v-model em input, select e date; valida e emite "criar".
-->
<template>
  <form class="card form form-linha" @submit.prevent="enviar">
    <label class="cresce">
      Tarefa
      <input v-model="form.titulo" placeholder="O que você precisa fazer?" maxlength="80" />
    </label>
    <label>
      Disciplina
      <select v-model="form.disciplinaId">
        <option disabled value="">Selecione</option>
        <option v-for="d in disciplinas" :key="d.id" :value="d.id">{{ d.nome }}</option>
      </select>
    </label>
    <label>
      Prazo
      <input v-model="form.prazo" type="date" />
    </label>
    <label>
      Prioridade
      <select v-model="form.prioridade">
        <option value="alta">Alta</option>
        <option value="media">Média</option>
        <option value="baixa">Baixa</option>
      </select>
    </label>
    <button type="submit" class="btn">Adicionar</button>
    <p v-if="erro" class="erro largura-total">{{ erro }}</p>
  </form>
</template>

<script setup>
import { reactive, ref } from 'vue'

const props = defineProps({ disciplinas: { type: Array, required: true } })
const emit = defineEmits(['criar'])

const form = reactive({ titulo: '', disciplinaId: '', prazo: '', prioridade: 'media' })
const erro = ref('')

function enviar() {
  if (!form.titulo.trim()) return (erro.value = 'Escreva o título da tarefa.')
  if (!form.disciplinaId) {
    erro.value = props.disciplinas.length ? 'Escolha uma disciplina.' : 'Cadastre uma disciplina primeiro.'
    return
  }
  emit('criar', { ...form })
  form.titulo = ''
  form.prazo = ''
  erro.value = ''
}
</script>
