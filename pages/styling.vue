<template>
  <section class="flex flex-col gap-4">
    <h1 class="text-2xl font-bold text-neutral-900">Styling kata</h1>
    <p class="text-neutral-600">A Storefront UI + Tailwind component, following the storefront's conventions.</p>

    <KataCard
      title="Carrara Marble Effect Tile"
      description="Polished porcelain wall and floor tile, 600 x 600mm."
      :price="24.5"
      :rating="4"
      :rating-count="128"
      @add="added++"
    />
    <KataCard title="Slate Grey Matt Tile" :price="18" :in-stock="false" />

    <p class="text-sm text-neutral-600" data-testid="added">Added to basket: {{ added }}</p>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { KataCard } from '~/components/KataCard'

const added = ref(0)
</script>
