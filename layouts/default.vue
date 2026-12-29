<template>
  <div class="shell">
    <header>
      <strong>{{ title }}</strong>
      <nav>
        <NuxtLink to="/">Home</NuxtLink>
        <NuxtLink to="/kata">Kata</NuxtLink>
        <NuxtLink to="/styling">Styling</NuxtLink>
      </nav>
    </header>
    <main><slot /></main>
    <footer>Rendered with the default layout</footer>
  </div>
</template>

<script setup lang="ts">
const { public: { kataTitle } } = useRuntimeConfig()
const title = kataTitle
</script>

<style>
body { font-family: system-ui, sans-serif; margin: 0; }
.shell { max-width: 720px; margin: 0 auto; padding: 1rem; }
header { display: flex; justify-content: space-between; border-bottom: 1px solid #ddd; padding-bottom: .5rem; }
nav a { margin-left: 1rem; }
footer { margin-top: 2rem; color: #777; font-size: .85rem; }
</style>
