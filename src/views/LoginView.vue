<template>
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="4">
        <v-card class="elevation-12 pa-4">
          <v-card-title class="text-h5 text-center mb-4">Iniciar sesión</v-card-title>
          <v-card-text>
            <v-form @submit.prevent="onLogin">
              <v-text-field
                v-model="email"
                label="Email"
                name="email"
                prepend-inner-icon="mdi-email"
                type="email"
                variant="outlined"
                required
              ></v-text-field>

              <v-text-field
                v-model="password"
                id="password"
                label="Contraseña"
                name="password"
                prepend-inner-icon="mdi-lock"
                type="password"
                variant="outlined"
                required
                class="mt-2"
              ></v-text-field>

              <v-alert v-if="error" type="error" variant="tonal" class="mt-4" density="compact">
                {{ error }}
              </v-alert>

              <div class="d-flex flex-column gap-2 mt-6">
                <v-btn type="submit" color="primary" block size="large">Entrar</v-btn>
                <v-btn variant="text" block @click="onReset" class="text-capitalize">
                  Recuperar contraseña
                </v-btn>
              </div>
            </v-form>
          </v-card-text>
          
          <v-divider class="mx-4 mt-2"></v-divider>
          
          <v-card-actions class="justify-center py-4">
            <span class="text-body-2">¿No tienes cuenta?</span>
            <v-btn to="/register" variant="text" color="primary" class="ml-1 text-capitalize px-2">
              Regístrate
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login, sendPasswordReset } from '@/services/auth.js'

const router = useRouter()

const email = ref('')
const password = ref('')
const error = ref('')

async function onLogin() {
    error.value = ''
    try {
        await login(email.value, password.value)
        router.push({ name: 'home', query: { 
            text: 'Ha iniciado sesión correctamente.', 
            title: "Login Success" ,
            icon: "mdi-account-check-outline"
        } 
    })
    } catch (e) {
        error.value = e.message || 'Error en el inicio de sesión'
    }
}

async function onReset() {
    const mail = window.prompt('Introduce tu email para recuperar la contraseña:')
    if (!mail) return
    try {
        await sendPasswordReset(mail)
        alert('Correo de recuperación enviado')
    } catch (e) {
        alert(e.message || 'Error al enviar correo')
    }
};
</script>

<style scoped>
.fill-height {
  min-height: 80vh;
}
</style>