# 🚩 ShowCase - Showcase de Productos
**Link del proyecto:** [https://Ignacio-Cuevas.github.io/m7-abp/](https://Ignacio-Cuevas.github.io/m7-abp/)

Aplicación moderna para el showcase y gestión administrativa de productos, construida con **Vue 3** y **Vuetify 4**.

Este proyecto cumple con los estándares de arquitectura escalable, integración de datos en tiempo real y pruebas automatizadas.

## 🚀 Tecnologías Principales
- **Vue 3 (Composition API)**: Framework principal para una arquitectura moderna.
- **Vuetify 4 (Material Design 3)**: Librería de componentes UI para una estética premium.
- **Pinia**: Gestión efectiva del estado global para datos de usuario y productos.
- **Firebase (Auth & Firestore)**: Integración de backend para autenticación y base de datos NoSQL.
- **Vue Router**: Sistema de navegación con guards de seguridad por roles (Admin/User).
- **Vitest**: Entorno de pruebas unitarias rápido y fiable.
- **Cypress**: Pruebas end-to-end (E2E) para asegurar el flujo crítico.

## 📂 Arquitectura del Proyecto
El proyecto está diseñado siguiendo una estructura basada en componentes y separación de responsabilidades:
- `/src/components`: Componentes desacoplados y reutilizables (Navbar, Cards, Lists).
- `/src/views`: Páginas principales agrupadas por dominio (Admin, Users, Auth).
- `/src/stores`: Almacenes de Pinia para mantener la consistencia del estado.
- `/src/services`: Capa de abstracción para servicios externos (Firebase).
- `/src/router`: Definición de rutas y lógica de protección de acceso.
- `/src/tests`: Cobertura de pruebas unitarias y especificaciones.

## 🛠️ Instalación y Configuración
1. **Clonar**:
   ```bash
   git clone <repo-url>
   ```
2. **Instalar Dependencias**:
   ```bash
   npm install
   ```
3. **Configuración de Firebase**:
   Crea un archivo `src/firebaseConfig.js` (puedes usar `src/firebaseConfig.example.js` como base) y añade tus credenciales.

### Comandos Disponibles
| Comando | Acción |
|---------|--------|
| `npm run dev` | Inicia el entorno de desarrollo local. |
| `npm run build` | Genera el bundle de producción optimizado. |
| `npm run test:unit` | Ejecuta las pruebas unitarias con Vitest. |
| `npm run cypress:open` | Abre el panel de Cypress para pruebas E2E. |

## 🧪 Pruebas
- **Unitarias**: Ubicadas en `src/tests/*.spec.js`. Prueban la lógica de los stores y componentes aislados.
- **E2E**: Ubicadas en `cypress/e2e`. Aseguran que los flujos de login y navegación funcionen correctamente.

---
**Entrega funcional, limpia y documentada para el proyecto M7.**
