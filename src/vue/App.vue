<!--
  [VUE.JS] Componente raiz: layout geral da aplicação.
  Contém o menu de navegação (NavBar) e o <router-view>, onde
  cada página é exibida conforme a rota atual.
-->
<template>
  <div class="layout">
    <NavBar />
    <main class="conteudo">
      <router-view />
    </main>
    <footer class="rodape">
      StudyFlow · Projeto acadêmico de Front-End com Vue.js + React · Amanda Moreira de Sá (37024276)
    </footer>
  </div>
</template>

<script setup>
import NavBar from './components/NavBar.vue'
</script>
