// CONCEPT 7: Composable — reusable logic, PHP Trait jaisa
// Yeh function kisi bhi component mein import kar ke use kar sakte hain
import { ref, computed } from 'vue'

export function useCounter(start = 0) {
  // ref — single reactive value
  const count = ref(start)

  // computed — count se automatically calculate hoti hai
  const doubled = computed(() => count.value * 2)
  const isZero = computed(() => count.value === 0)

  function increment() { count.value++ }
  function decrement() { if (count.value > 0) count.value-- }
  function reset() { count.value = start }

  return { count, doubled, isZero, increment, decrement, reset }
}
