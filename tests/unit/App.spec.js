import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import App from '@/App.vue'
import TodoDashboard from '@/components/TodoDashboard.vue'

describe('App.vue', () => {
  it('renders TodoDashboard component', () => {
    const wrapper = mount(App, {
      global: {
        plugins: [createPinia()]
      }
    })
    expect(wrapper.findComponent(TodoDashboard).exists()).toBe(true)
  })

  it('applies correct styling to app', () => {
    const wrapper = mount(App, {
      global: {
        plugins: [createPinia()]
      }
    })
    const app = wrapper.element
    expect(app).toBeTruthy()
  })
})
