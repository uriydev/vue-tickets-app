<script setup lang="ts">
// Пока пусто, добавим позже
</script>

<template>
  <div :class="$style.ticketList">
    <h2>Список заявок</h2>
    <p>Здесь будут заявки...</p>
  </div>
</template>

<style module lang="scss">
.ticketList {
  background: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  
  h2 {
    color: #2c3e50;
    margin-top: 0;
  }
}
</style>