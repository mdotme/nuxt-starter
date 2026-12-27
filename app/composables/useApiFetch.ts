export const useApiFetch = createUseFetch(() => ({
  $fetch: useNuxtApp().$api as typeof $fetch,
}));
