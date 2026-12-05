<!--
  [VUE.JS] Cabeçalho reutilizável de página (título e descrição).
  Usa <slot> para permitir botões/ações à direita.
-->
<template>
  <div class="page-header">
    <div>
      <h1>{{ titulo }}</h1>
      <p v-if="descricao" class="muted">{{ descricao }}</p>
    </div>
    <div class="page-header-acoes"><slot /></div>
  </div>
</template>

<script setup>
defineProps({
  titulo: { type: String, required: true },
  descricao: String,
})
</script>
