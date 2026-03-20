<template>
  <v-app>
    <NavbarComp />
    <v-main>
      <div class="py-3">
        <RouterView />
      </div>
    </v-main>
  </v-app>
</template>

<script setup>
import { RouterView } from 'vue-router'
import NavbarComp from './components/NavbarComp.vue'
</script>

<style scoped></style>