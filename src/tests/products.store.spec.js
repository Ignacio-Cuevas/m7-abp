import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useProductsStore } from '../stores/products.store'

// Mocking Firebase to avoid network errors
vi.mock('firebase/firestore', () => ({
  collection: vi.fn(),
  getDocs: vi.fn(),
  addDoc: vi.fn(),
  deleteDoc: vi.fn(),
  doc: vi.fn(),
  updateDoc: vi.fn(),
  getFirestore: vi.fn()
}))

vi.mock('@/firebaseConfig.js', () => ({
  db: {}
}))

describe('ProductsStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('initializes with default categories', () => {
    const store = useProductsStore()
    expect(store.categories).toContain('Hogar')
    expect(store.categories).toContain('Cocina')
    expect(store.categories).toContain('Jardín')
    expect(store.categories).toContain('Dormitorio')
  })

  it('initializes with empty products list', () => {
    const store = useProductsStore()
    expect(store.products).toEqual([])
  })
})
