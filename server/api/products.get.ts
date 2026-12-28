// Server route: the data source the Kata page fetches during SSR.
export default defineEventHandler(async () => {
  await new Promise((r) => setTimeout(r, 300)) // simulate latency
  return {
    fetchedAt: new Date().toISOString(),
    items: [
      { id: 1, name: 'Metro White Tile', price: 24.99 },
      { id: 2, name: 'Oak Vanity Unit', price: 349 },
      { id: 3, name: 'Chrome Basin Mixer', price: 89.5 },
    ],
  }
})
