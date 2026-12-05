<!--
  [VUE.JS → REACT] Rota Vue que hospeda a página Pomodoro, feita em REACT.
  O componente ReactIsland monta o React dentro desta página.
-->
<template>
  <ReactIsland :component="PomodoroPage" />
</template>

<script setup>
import ReactIsland from '../components/ReactIsland.vue'
import PomodoroPage from '../../react/pages/PomodoroPage.jsx'
</script>
