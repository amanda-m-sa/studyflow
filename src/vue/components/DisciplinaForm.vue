<!--
  [VUE.JS] Formulário de disciplina (criar e editar).
  - v-model liga os campos ao estado local do formulário.
  - Validação simples antes de emitir o evento "salvar".
  - Comunicação com o componente pai via emits (salvar / cancelar).
-->
<template>
  <form class="card form" @submit.prevent="enviar">
    <h2>{{ editando ? 'Editar disciplina' : 'Nova disciplina' }}</h2>
    <label>
      Nome
      <input v-model="form.nome" placeholder="Ex.: Banco de Dados" maxlength="40" />
    </label>
    <label>
      Meta semanal (horas)
      <input v-model.number="form.metaHorasSemana" type="number" min="0" max="80" step="0.5" />
    </label>
    <label v-if="editando">
      Cor
      <input v-model="form.cor" type="color" />
    </label>
    <p v-if="erro" class="erro">{{ erro }}</p>
    <div class="form-acoes">
      <button type="submit" class="btn">{{ editando ? 'Salvar alterações' : 'Adicionar' }}</button>
      <button v-if="editando" type="button" class="btn btn-sec" @click="$emit('cancelar')">Cancelar</button>
    </div>
  </form>
</template>

<script setup>
import { reactive, ref, watch, computed } from 'vue'

const props = defineProps({
  disciplina: { type: Object, default: null }, // se vier preenchida → modo edição
})
const emit = defineEmits(['salvar', 'cancelar'])

const vazio = () => ({ nome: '', metaHorasSemana: 2, cor: '#4f46e5' })
const form = reactive(vazio())
const erro = ref('')
const editando = computed(() => !!props.disciplina)

// Quando o pai escolhe uma disciplina para editar, preenche o formulário
watch(
  () => props.disciplina,
  (d) => {
    Object.assign(form, d ? { nome: d.nome, metaHorasSemana: d.metaHorasSemana, cor: d.cor } : vazio())
    erro.value = ''
  },
  { immediate: true },
)

function enviar() {
  if (!form.nome.trim()) {
    erro.value = 'Informe o nome da disciplina.'
    return
  }
  emit('salvar', { ...form })
  if (!editando.value) Object.assign(form, vazio())
  erro.value = ''
}
</script>
