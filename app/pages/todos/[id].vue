<script lang="ts" setup>
interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

const route = useRoute();

const { data: todo, error } = await useApiFetch<Todo>(
  () => `/todos/${route.params.id}`
);
if (error.value) {
  showError({
    status: 404,
  });
}

useSeoMeta({
  title: () => todo.value?.title,
});
</script>

<template>
  <pre>{{ todo }}</pre>
</template>
