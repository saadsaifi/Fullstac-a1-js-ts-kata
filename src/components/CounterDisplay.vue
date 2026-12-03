<script setup lang="ts">
// CONCEPT 5a: Props — parent se data receive karna
// PHP constructor arguments jaisa
const props = defineProps<{
  count: number
  doubled: number
  label: string
  isZero: boolean
}>()
</script>

<template>
  <div class="display">
    <p class="label">{{ props.label }}</p>
    <p class="count" :class="{ zero: props.isZero }">{{ props.count }}</p>
    <p class="doubled">Double: {{ props.doubled }}</p>
    <!-- Slot: parent is display ke andar extra content inject kar sakta hai -->
    <slot />
  </div>
</template>

<style scoped>
.display { text-align: center; padding: 1rem; }
.label { font-size: 0.85rem; color: #888; margin-bottom: 0.5rem; }
.count { font-size: 3rem; font-weight: bold; color: #2c3e50; transition: all 0.2s; }
.count.zero { color: #bbb; }
.doubled { font-size: 0.9rem; color: #7f8c8d; margin-top: 0.25rem; }
</style>
