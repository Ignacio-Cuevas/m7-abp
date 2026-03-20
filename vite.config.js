import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  base: '/m7-abp/',
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  test: {
    environment: 'happy-dom',
    globals: true,
    setupFiles: 'src/tests/setup.js',
    include: ['src/**/*.{test,spec}.{js,ts,jsx,tsx}'],
    css: true,
    deps: {
      optimizer: {
        web: {
          include: ['vuetify']
        }
      }
    }
  },
})
