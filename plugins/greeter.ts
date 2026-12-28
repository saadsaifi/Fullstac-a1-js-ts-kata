// Plugin: registered automatically from /plugins and injected as `$greet`
// (available in components via useNuxtApp().$greet).
export default defineNuxtPlugin(() => {
  return {
    provide: {
      greet: (name: string) => `Hello, ${name}!`,
    },
  }
})
