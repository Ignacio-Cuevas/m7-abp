<template>
  <v-app-bar flat border color="surface">
    <v-container class="d-flex align-center">
      <v-toolbar-title class="font-weight-bold" style="cursor: pointer" @click="router.push('/')">
        ShowCase
      </v-toolbar-title>

      <v-spacer></v-spacer>

      <v-btn to="/" variant="text" class="text-capitalize">Home</v-btn>
      <v-btn to="/about" variant="text" class="text-capitalize">Nosotros</v-btn>
      <v-btn to="/products" variant="text" class="text-capitalize">Productos</v-btn>

      <!-- Admin Menu -->
      <v-menu v-if="isAdmin">
        <template v-slot:activator="{ props }">
          <v-btn variant="text" class="text-capitalize" v-bind="props">
            Admin
            <v-icon end icon="mdi-chevron-down"></v-icon>
          </v-btn>
        </template>
        <v-list>
          <v-list-item to="/admin/products">
            <v-list-item-title>Productos</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>

      <!-- Auth Buttons -->
      <template v-if="!isAuth">
        <v-btn to="/login" variant="text" class="text-capitalize">Login</v-btn>
        <v-btn to="/register" color="primary" class="text-capitalize ml-2" elevation="0">Register</v-btn>
      </template>

      <template v-else>
        <v-btn variant="text" @click="onLogout" class="text-capitalize">Logout</v-btn>
        <v-btn :to="{name: 'profile', params: {id: userStore.user.uid }}" variant="tonal" class="text-capitalize ml-2">
          Hola, {{ displayName }}
        </v-btn>
      </template>
    </v-container>
  </v-app-bar>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { computed } from 'vue'
import { useUserStore } from '@/stores/user.store.js'
import { logout } from '@/services/auth.js'

const router = useRouter()
const userStore = useUserStore()

const isAuth = computed(() => userStore.isAuthenticated)
const isAdmin = computed(() => userStore.user?.role === 'admin')

const displayName = computed(() => {
    const u = userStore.user
    if (!u) return ''
    return `${u.firstname || ''} ${u.lastname || ''}`.trim() || u.email
});

async function onLogout() {
    try {
        await logout()
        userStore.clearUser()
        router.push({ name: 'home' })
    } catch (e) {
        console.error(e)
    }
}
</script>

<style scoped>
.v-btn--active {
    font-weight: 600;
}
</style>