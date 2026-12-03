# A1.2 — Vue 3 Composition API Kata

A shopping cart component demonstrating all 7 Vue 3 Composition API concepts.

## Concepts covered

| Concept | File | What it does |
|---|---|---|
| `ref` | `App.vue` | `productName` — single reactive value |
| `reactive` | `App.vue` | `cart` object — price, items, discount |
| `computed` | `App.vue` | `subtotal`, `total` — auto-calculated |
| `watch` | `App.vue` | Logs every cart item change |
| `props` | `CounterDisplay.vue` | Receives count, label from parent |
| `emits` | `CounterControls.vue` | Sends increment/decrement/reset to parent |
| `slots` | `Card.vue` | Default + named footer slot |
| `composable` | `useCounter.ts` | Reusable counter logic (ref + computed inside) |

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:5173`
