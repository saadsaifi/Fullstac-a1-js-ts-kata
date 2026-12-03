<script setup lang="ts">
// CONCEPT 6: Slots — parent ka content andar inject kare
// PHP Blade ka @yield jaisa
defineProps<{ title: string }>()
</script>

<template>
  <div class="card">
    <h3 class="card-title">{{ title }}</h3>
    <div class="card-body">
      <!-- Default slot: parent jo bhi andar likhe, yahan aayega -->
      <slot />
    </div>
    <!-- Named slot: parent specific jagah content de sakta hai -->
    <div v-if="$slots.footer" class="card-footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<style scoped>
.card { background: white; border-radius: 10px; padding: 1.5rem; box-shadow: 0 2px 8px rgba(0,0,0,0.1); margin-bottom: 1rem; }
.card-title { font-size: 1rem; font-weight: 700; color: #555; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 1px; }
.card-footer { margin-top: 1rem; padding-top: 1rem; border-top: 1px solid #eee; color: #888; font-size: 0.85rem; }
</style>
