import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import HeaderComp from '../components/HeaderComp.vue'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

const vuetify = createVuetify({
  components,
  directives,
})

describe('HeaderComp.vue', () => {
  it('renders fixed text from slot', () => {
    const wrapper = mount(HeaderComp, {
      global: {
        plugins: [vuetify],
      },
      slots: {
        default: 'Test Title'
      }
    })
    expect(wrapper.text()).toContain('Test Title')
  })

  it('renders default text when no slot is provided', () => {
    const wrapper = mount(HeaderComp, {
      global: {
        plugins: [vuetify],
      }
    })
    expect(wrapper.text()).toContain('Titulo Página')
  })
})
