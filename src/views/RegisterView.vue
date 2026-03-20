<template>
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="6">
        <v-card class="elevation-12 pa-4">
          <v-card-title class="text-h5 text-center mb-4">Registrar cuenta</v-card-title>
          <v-card-text>
            <v-form @submit.prevent="onRegister">
              <v-row>
                <v-col cols="12" sm="6">
                  <v-text-field
                    v-model="firstname"
                    label="Nombre"
                    variant="outlined"
                    density="comfortable"
                    required
                  ></v-text-field>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field
                    v-model="lastname"
                    label="Apellido"
                    variant="outlined"
                    density="comfortable"
                    required
                  ></v-text-field>
                </v-col>
              </v-row>

              <v-text-field
                v-model="email"
                label="Email"
                type="email"
                variant="outlined"
                density="comfortable"
                prepend-inner-icon="mdi-email"
                required
              ></v-text-field>

              <v-text-field
                v-model="password"
                label="Contraseña"
                type="password"
                variant="outlined"
                density="comfortable"
                prepend-inner-icon="mdi-lock"
                required
                class="mt-2"
              ></v-text-field>

              <v-text-field
                v-model="confirm"
                label="Confirmar contraseña"
                type="password"
                variant="outlined"
                density="comfortable"
                prepend-inner-icon="mdi-lock-check"
                required
                class="mt-2"
              ></v-text-field>

              <v-alert v-if="error" type="error" variant="tonal" class="mt-4" density="compact">
                {{ error }}
              </v-alert>

              <v-btn type="submit" color="primary" block size="large" class="mt-6 text-capitalize">
                Crear cuenta
              </v-btn>
            </v-form>
          </v-card-text>
          <v-card-actions class="justify-center py-4">
            <span class="text-body-2">¿Ya tienes cuenta?</span>
            <v-btn to="/login" variant="text" color="primary" class="ml-1 text-capitalize px-2">
              Inicia sesión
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
import { register } from '../services/auth'

const router = useRouter()

const firstname = ref('')
const lastname = ref('')
const email = ref('')
const password = ref('')
const confirm = ref('')
const error = ref('')

async function onRegister() {
    error.value = ''
    if (password.value !== confirm.value) {
        error.value = 'Las contraseñas no coinciden'
        return
    }
    try {
        await register(email.value, password.value, {
            firstname: firstname.value,
            lastname: lastname.value,
        })
        router.push('/')
    } catch (e) {
        error.value = e.message || 'Error al crear cuenta'
    }
}
</script>

<style scoped>
.fill-height {
  min-height: 80vh;
}
</style>