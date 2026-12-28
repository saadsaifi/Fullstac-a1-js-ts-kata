<template>
  <section>
    <h1>Kata page</h1>
    <p>{{ greeting }}</p>

    <p v-if="pending">Loading...</p>
    <p v-else-if="error" class="err">Failed to load: {{ error.message }}</p>
    <template v-else-if="data">
      <ul>
        <li v-for="p in data.items" :key="p.id">{{ p.name }} - £{{ p.price }}</li>
      </ul>
      <small>Fetched at {{ data.fetchedAt }} on the <strong>{{ where }}</strong></small>
    </template>

    <button @click="refresh()">Refetch (client-side)</button>
  </section>
</template>

<script setup lang="ts">
interface Product { id: number; name: string; price: number }
interface ProductsResponse { fetchedAt: string; items: Product[] }

const { $greet } = useNuxtApp()
const { public: { apiBase } } = useRuntimeConfig()
const greeting = $greet('Nuxt kata')

// Runs on the server during SSR; the payload is serialised into the HTML
// and reused on hydration, so the client does NOT fetch it again.
const { data, pending, error, refresh } = await useAsyncData<ProductsResponse>(
  'kata-products',
  () => $fetch<ProductsResponse>(`${apiBase}/products`),
)

const where = import.meta.server ? 'server' : 'client (hydrated payload)'
</script>

<style scoped>
.err { color: #b00020; }
button { margin-top: 1rem; }
</style>
