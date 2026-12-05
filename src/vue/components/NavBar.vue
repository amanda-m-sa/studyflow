<!--
  [VUE.JS] Barra de navegação responsiva.
  - Usa <router-link> para trocar de página sem recarregar (SPA).
  - Estado local "aberto" controla o menu hambúrguer no celular.
-->
<template>
  <header class="navbar">
    <router-link to="/" class="marca" @click="aberto = false">
      <span class="logo">🎓</span> StudyFlow
    </router-link>

    <button class="hamburguer" :aria-expanded="aberto" aria-label="Abrir menu" @click="aberto = !aberto">
      ☰
    </button>

    <nav :class="['links', { aberto }]">
      <router-link
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        class="link"
        @click="aberto = false"
      >
        {{ link.label }}
      </router-link>
    </nav>
  </header>
</template>

<script setup>
import { ref } from 'vue'

const aberto = ref(false)

const links = [
  { to: '/', label: 'Início' },
  { to: '/disciplinas', label: 'Disciplinas' }, // Vue.js
  { to: '/tarefas', label: 'Tarefas' }, // Vue.js
  { to: '/pomodoro', label: 'Pomodoro' }, // React
  { to: '/painel', label: 'Painel' }, // React
]
</script>
