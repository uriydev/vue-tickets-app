<script lang="ts" setup>
const props = defineProps<{
  label: string;
  disabled?: boolean;
  onClick: () => void;
}>();
</script>

<template>
  <button
    :disabled="props.disabled"
    @click="props.onClick"
    :class="$style.button"
  >
    {{ props.label }}
  </button>
</template>

<style module lang="scss">
.button {
  padding: 8px 16px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  &:hover { background-color: #0056b3; }
  &:disabled { background-color: #ccc; cursor: not-allowed; }
}
</style>