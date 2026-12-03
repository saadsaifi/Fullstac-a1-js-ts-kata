<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue'
import { useCounter } from '@/composables/useCounter'
import Card from '@/components/Card.vue'
import CounterDisplay from '@/components/CounterDisplay.vue'
import CounterControls from '@/components/CounterControls.vue'

// ─── CONCEPT 1: ref — single reactive value ───────────────────────────────
// Yeh badlega toh UI automatically update ho gi
const productName = ref('Bathroom Tiles')
const watchLog = ref<string[]>([])

// ─── CONCEPT 2: reactive — poora object reactive ──────────────────────────
// Koi bhi property change karo — UI update ho gi
const cart = reactive({
  items: 0,
  pricePerItem: 25,
  discount: 0,
})

// ─── CONCEPT 3: computed — doosri values se calculate hoti hai ────────────
// Jab bhi cart.items ya cart.pricePerItem ya cart.discount badle,
// subtotal aur total khud recalculate ho jate hain
const subtotal = computed(() => cart.items * cart.pricePerItem)
const total = computed(() => subtotal.value - (subtotal.value * cart.discount) / 100)

// ─── CONCEPT 4: watch — jab value change ho, kuch karo ───────────────────
// Yahan cart.items ko watch kar rahe hain
// Jab badle toh log mein entry add karo
watch(
  () => cart.items,
  (newVal, oldVal) => {
    const msg = newVal > oldVal
      ? `+1 item added → total: ${newVal}`
      : newVal < oldVal
        ? `-1 item removed → total: ${newVal}`
        : `Reset → total: ${newVal}`
    watchLog.value.unshift(msg)
    if (watchLog.value.length > 5) watchLog.value.pop()
  }
)

// ─── CONCEPT 7: Composable — useCounter reusable logic ────────────────────
// Same logic jo Cart items aur ek alag counter dono use kar rahe hain
const { count, doubled, isZero, increment, decrement, reset } = useCounter(0)

// Cart items ko counter ke sath sync karo
function handleIncrement() {
  increment()
  cart.items = count.value
}
function handleDecrement() {
  decrement()
  cart.items = count.value
}
function handleReset() {
  reset()
  cart.items = count.value
}
</script>

<template>
  <div class="app">
    <h1>🛁 Vue 3 Composition API Kata</h1>
    <p class="subtitle">Shopping Cart — sab concepts ek saath</p>

    <!-- CONCEPT 6: Slot usage — Card ke andar content inject kar rahe hain -->
    <Card title="📦 ref — Product Name">
      <div class="row">
        <label>Product:</label>
        <!-- v-model ref ko update karta hai automatically -->
        <input v-model="productName" class="input" />
        <span class="badge">{{ productName }}</span>
      </div>
      <!-- named slot -->
      <template #footer>ref: productName changes → UI updates instantly</template>
    </Card>

    <Card title="🛒 reactive + computed — Cart">
      <div class="row">
        <label>Price per item (£):</label>
        <input v-model.number="cart.pricePerItem" type="number" class="input small" />
      </div>
      <div class="row">
        <label>Discount (%):</label>
        <input v-model.number="cart.discount" type="number" class="input small" min="0" max="100" />
      </div>
      <div class="summary">
        <p>Items: <strong>{{ cart.items }}</strong></p>
        <p>Subtotal: <strong>£{{ subtotal.toFixed(2) }}</strong></p>
        <p class="total">Total after discount: <strong>£{{ total.toFixed(2) }}</strong></p>
      </div>
      <template #footer>reactive object + computed total — changes automatically</template>
    </Card>

    <!-- CONCEPT 5: Props → CounterDisplay, Emits ← CounterControls -->
    <Card title="🔢 props + emits + composable — Counter">
      <!-- Props: data pass karo child ko -->
      <CounterDisplay
        :count="count"
        :doubled="doubled"
        :is-zero="isZero"
        label="Cart Items"
      >
        <!-- Slot: CounterDisplay ke andar extra content -->
        <p v-if="isZero" class="hint">Add some items!</p>
      </CounterDisplay>

      <!-- Emits: child se events sun rahe hain -->
      <CounterControls
        @increment="handleIncrement"
        @decrement="handleDecrement"
        @reset="handleReset"
      />
      <template #footer>useCounter composable — ref + computed inside, reusable anywhere</template>
    </Card>

    <Card title="👁️ watch — Change Log">
      <ul class="log">
        <li v-for="(entry, i) in watchLog" :key="i">{{ entry }}</li>
        <li v-if="watchLog.length === 0" class="empty">Use the counter above to see changes logged here</li>
      </ul>
      <template #footer>watch(cart.items) → fires every time items change</template>
    </Card>
  </div>
</template>

<style scoped>
.app { max-width: 540px; margin: 0 auto; }
h1 { font-size: 1.6rem; margin-bottom: 0.25rem; }
.subtitle { color: #888; margin-bottom: 1.5rem; }
.row { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem; }
label { min-width: 140px; color: #555; font-size: 0.9rem; }
.input { border: 1px solid #ddd; border-radius: 6px; padding: 0.4rem 0.75rem; font-size: 0.95rem; flex: 1; }
.input.small { width: 80px; flex: none; }
.badge { background: #3498db; color: white; padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.85rem; }
.summary { background: #f8f9fa; border-radius: 8px; padding: 0.75rem 1rem; margin-top: 0.5rem; }
.summary p { margin-bottom: 0.25rem; color: #555; }
.total { color: #2ecc71 !important; font-size: 1.05rem; }
.hint { text-align: center; color: #aaa; font-size: 0.85rem; margin-top: 0.5rem; }
.log { list-style: none; }
.log li { padding: 0.4rem 0.75rem; background: #f0f4ff; border-left: 3px solid #3498db; margin-bottom: 0.4rem; border-radius: 0 6px 6px 0; font-size: 0.9rem; color: #2c3e50; }
.log li.empty { background: #f9f9f9; border-left-color: #ddd; color: #aaa; }
</style>
