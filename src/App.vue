<script lang="ts" setup>
import Button from './components/BaseButton.vue';
import Input from './components/BaseInput.vue';
import Select from './components/BaseSelect.vue';
import { ref } from 'vue';

const formData = ref<{ name: string; choice: string }>({ name: '', choice: '' });
const submit = () => alert(`Submitted: ${JSON.stringify(formData.value)}`);
const options = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
];
</script>

<template>
  <div :class="$style.container">
    <Input placeholder="Your name" @update:value="(val) => formData.name = val" />
    <Select :options="options" @update:value="(val) => formData.choice = val" />
    <Button label="Submit" :onClick="submit" />
  </div>
</template>

<style module lang="scss">
.container {
  max-width: 400px;
  margin: 20px auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>