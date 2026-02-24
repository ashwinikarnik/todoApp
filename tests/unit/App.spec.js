import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import App from '@/App.vue'
import AsuHeader from '@/components/AsuHeader.vue'
import AsuFooter from '@/components/AsuFooter.vue'
import TodoDashboard from '@/components/TodoDashboard.vue'

describe('App.vue', () => {
  it('renders AsuHeader component', () => {
    const wrapper = mount(App, {
      global: {
        plugins: [createPinia()]
      }
    })
    expect(wrapper.findComponent(AsuHeader).exists()).toBe(true)
  })

  it('renders AsuFooter component', () => {
    const wrapper = mount(App, {
      global: {
        plugins: [createPinia()]
      }
    })
    expect(wrapper.findComponent(AsuFooter).exists()).toBe(true)
  })

  it('renders TodoDashboard component', () => {
    const wrapper = mount(App, {
      global: {
        plugins: [createPinia()]
      }
    })
    expect(wrapper.findComponent(TodoDashboard).exists()).toBe(true)
  })

  it('has proper layout structure', () => {
    const wrapper = mount(App, {
      global: {
        plugins: [createPinia()]
      }
    })
    expect(wrapper.find('.app-wrapper').exists()).toBe(true)
    expect(wrapper.find('.app-main').exists()).toBe(true)
  })
})
