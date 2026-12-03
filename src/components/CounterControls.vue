<script setup lang="ts">
// CONCEPT 5b: Emits — child se parent ko signal bhejna
// PHP callback function jaisa — child parent ko batata hai kya hua
const emit = defineEmits<{
  increment: []
  decrement: []
  reset: []
}>()
</script>

<template>
  <div class="controls">
    <button class="btn btn-danger" @click="emit('decrement')">−</button>
    <button class="btn btn-secondary" @click="emit('reset')">Reset</button>
    <button class="btn btn-success" @click="emit('increment')">+</button>
  </div>
</template>

<style scoped>
.controls { display: flex; gap: 0.75rem; justify-content: center; margin-top: 1rem; }
.btn { padding: 0.5rem 1.25rem; border: none; border-radius: 6px; font-size: 1.25rem; cursor: pointer; font-weight: bold; transition: opacity 0.2s; }
.btn:hover { opacity: 0.85; }
.btn-success { background: #2ecc71; color: white; }
.btn-danger { background: #e74c3c; color: white; }
.btn-secondary { background: #95a5a6; color: white; font-size: 0.85rem; }
</style>
