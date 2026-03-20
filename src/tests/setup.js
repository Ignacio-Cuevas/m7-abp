import { vi } from 'vitest'

// Mock para archivos CSS/Styles
vi.mock('vuetify/styles', () => ({}))
vi.mock('@fontsource/roboto/100.css', () => ({}))
vi.mock('@fontsource/roboto/300.css', () => ({}))
vi.mock('@fontsource/roboto/400.css', () => ({}))
vi.mock('@fontsource/roboto/500.css', () => ({}))
vi.mock('@fontsource/roboto/700.css', () => ({}))
vi.mock('@fontsource/roboto/900.css', () => ({}))
