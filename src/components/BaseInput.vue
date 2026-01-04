<script lang="ts" setup>
import { ref } from 'vue';

const props = defineProps<{
  placeholder?: string;
  type?: string; // 'text', 'password' и т.д.
}>();

const emit = defineEmits(['update:value']);
const inputValue = ref<string>('');

defineOptions({
  name: 'BaseInput'
});

const handleInput = (event: Event) => {
  inputValue.value = (event.target as HTMLInputElement).value;
  emit('update:value', inputValue.value);
};
</script>

<template>
  <input
    :type="props.type || 'text'"
    :placeholder="props.placeholder"
    :value="inputValue"
    @input="handleInput"
    :class="$style.input"
  />
</template>

<style module lang="scss">
.input {
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  width: 100%;
  &:focus { border-color: #007bff; outline: none; }
}
</style>