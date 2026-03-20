<template>
  <header class="py-10">
    <h1 class="text-h3 text-center font-weight-bold color-primary">
      <slot>Titulo Página</slot>
    </h1>
    <v-divider class="mx-auto mt-4" width="60" thickness="3" color="primary"></v-divider>
  </header>
</template>

<script setup>
</script>

<style scoped>
.color-primary {
  color: rgb(var(--v-theme-primary));
}
</style>