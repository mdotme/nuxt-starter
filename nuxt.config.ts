// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  css: ['~/assets/css/main.css'],
  devtools: { enabled: true },
  modules: ['@nuxt/eslint', '@nuxt/ui'],
  runtimeConfig: {
    public: {
      apiBase: '', // NUXT_PUBLIC_API_BASE
    },
  },
  compatibilityDate: '2025-12-22',
});
