<script lang="ts" setup>
const count = useState('count', () => 0);
</script>

<template>
  <div>
    <h1>I'm about page</h1>
    <UButton size="xl" @click="count++"> Count: {{ count }} </UButton>
  </div>
</template>
