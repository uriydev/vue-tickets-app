<script lang="ts" setup>
import { ref } from 'vue';

interface Option {
  value: string;
  label: string;
}

const props = defineProps<{
  options: Option[];
}>();

const emit = defineEmits(['update:value']);
const selectedValue = ref<string>(props.options[0]?.value || '');

defineOptions({
  name: 'BaseSelect'
});

const handleChange = (event: Event) => {
  selectedValue.value = (event.target as HTMLSelectElement).value;
  emit('update:value', selectedValue.value);
};
</script>

<template>
  <select :value="selectedValue" @change="handleChange" :class="$style.select">
    <option v-for="option in props.options" :key="option.value" :value="option.value">
      {{ option.label }}
    </option>
  </select>
</template>

<style module lang="scss">
.select {
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  background-color: white;
  cursor: pointer;
  &:focus { border-color: #007bff; outline: none; }
}
</style>