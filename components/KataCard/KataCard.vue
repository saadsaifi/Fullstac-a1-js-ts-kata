<template>
  <article
    class="flex flex-col gap-3 rounded-md border border-neutral-200 bg-white p-4 shadow-md md:flex-row md:items-center md:gap-6"
    data-testid="kata-card"
  >
    <div class="flex-1">
      <h2 class="text-lg font-medium text-neutral-900">{{ title }}</h2>
      <p v-if="description" class="mt-1 text-sm text-neutral-600">{{ description }}</p>

      <div v-if="rating !== undefined" class="mt-2 flex items-center gap-2">
        <SfRating :value="rating" :max="5" size="sm" />
        <SfCounter size="sm">{{ ratingCount ?? 0 }}</SfCounter>
      </div>
    </div>

    <div class="flex flex-col gap-2 md:items-end">
      <span class="text-xl font-bold text-primary-700" data-testid="kata-card-price">£{{ formattedPrice }}</span>
      <span :class="['text-sm font-medium', inStock ? 'text-secondary-700' : 'text-negative-700']">
        {{ inStock ? 'In stock' : 'Out of stock' }}
      </span>
      <SfButton type="button" size="sm" :disabled="!inStock" @click="emit('add')">Add to basket</SfButton>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { SfButton, SfRating, SfCounter } from '@storefront-ui/vue'
import type { KataCardProps } from './types'

const props = withDefaults(defineProps<KataCardProps>(), {
  description: '',
  rating: undefined,
  ratingCount: 0,
  inStock: true,
})

const emit = defineEmits<{ add: [] }>()

const formattedPrice = computed(() => props.price.toFixed(2))
</script>
