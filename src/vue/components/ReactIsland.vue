<!--
  ============================================================
  [VUE.JS → REACT] PONTE ENTRE OS DOIS FRAMEWORKS
  ============================================================
  Este componente Vue cria uma "ilha" React: ao ser montado,
  cria uma raiz React (createRoot) dentro de uma <div> e
  renderiza o componente React recebido via props.
  Ao sair da rota, a raiz React é desmontada (unmount),
  evitando vazamento de memória.
  ============================================================
-->
<template>
  <div ref="alvo" class="react-island"></div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { createElement } from 'react'
import { createRoot } from 'react-dom/client'

const props = defineProps({
  component: { type: [Function, Object], required: true }, // componente React
  props: { type: Object, default: () => ({}) }, // props repassadas ao React
})

const alvo = ref(null)
let root = null

function render() {
  root?.render(createElement(props.component, props.props))
}

onMounted(() => {
  root = createRoot(alvo.value)
  render()
})

watch(() => props.props, render, { deep: true })

onBeforeUnmount(() => {
  root?.unmount()
  root = null
})
</script>
