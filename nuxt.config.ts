export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  ssr: true,
  modules: ['@nuxtjs/tailwindcss'],
  // index.ts barrels are for imports, not auto-registered components.
  components: [{ path: '~/components', ignore: ['**/index.ts'] }],
  // Runtime config: `apiSecret` is server-only, everything under `public` is exposed to the client.
  runtimeConfig: {
    apiSecret: 'server-only-secret',
    public: {
      kataTitle: 'Nuxt Kata',
      apiBase: '/api',
    },
  },
})
