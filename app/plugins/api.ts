import type { $Fetch } from 'ofetch';

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig();

  // Typed as plain ofetch: Nitro's `$fetch` types only describe internal routes
  const api = $fetch.create({
    baseURL: config.public.apiBase,
    // Your logic goes here (onRequest, onResponseError, etc.)
  }) as $Fetch;

  return {
    provide: { api },
  };
});
