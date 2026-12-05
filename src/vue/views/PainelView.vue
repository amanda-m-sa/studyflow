<!--
  [VUE.JS → REACT] Rota Vue que hospeda o Painel de estatísticas, feito em REACT.
-->
<template>
  <ReactIsland :component="PainelPage" />
</template>

<script setup>
import ReactIsland from '../components/ReactIsland.vue'
import PainelPage from '../../react/pages/PainelPage.jsx'
</script>
