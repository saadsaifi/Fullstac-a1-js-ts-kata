export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  ssr: true,
  // Runtime config: `apiSecret` is server-only, everything under `public` is exposed to the client.
  runtimeConfig: {
    apiSecret: 'server-only-secret',
    public: {
      kataTitle: 'Nuxt Kata',
      apiBase: '/api',
    },
  },
})
