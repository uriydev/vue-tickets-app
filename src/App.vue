<script setup lang="ts">
import { ref } from 'vue'
import TicketList from './components/TicketList.vue'

const title = ref('Система заявок')
</script>

<template>
  <div :class="$style.app">
    <header :class="$style.header">
      <h1>{{ title }}</h1>
    </header>
    <main :class="$style.main">
      <TicketList />
    </main>
  </div>
</template>

<style module lang="scss">
.app {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.header {
  background: #2c3e50;
  color: white;
  padding: 20px;
  text-align: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  
  h1 {
    margin: 0;
    font-size: 2rem;
  }
}

.main {
  max-width: 1200px;
  margin: 30px auto;
  padding: 0 20px;
}
</style>