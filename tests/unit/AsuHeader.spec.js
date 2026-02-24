import { mount } from '@vue/test-utils'
import AsuHeader from '@/components/AsuHeader.vue'

describe('AsuHeader.vue', () => {
  it('renders the ASU header', () => {
    const wrapper = mount(AsuHeader)
    expect(wrapper.find('.asu-header').exists()).toBe(true)
  })

  it('displays the ASU logo', () => {
    const wrapper = mount(AsuHeader)
    expect(wrapper.find('.asu-logo').exists()).toBe(true)
  })

  it('renders navigation links', () => {
    const wrapper = mount(AsuHeader)
    const navLinks = wrapper.findAll('.asu-nav-link')
    expect(navLinks.length).toBe(5)
  })

  it('has correct navigation link text', () => {
    const wrapper = mount(AsuHeader)
    const navLinks = wrapper.findAll('.asu-nav-link')
    
    expect(navLinks[0].text()).toBe('Academics')
    expect(navLinks[1].text()).toBe('Admissions')
    expect(navLinks[2].text()).toBe('Research')
    expect(navLinks[3].text()).toBe('Athletics')
    expect(navLinks[4].text()).toBe('My ASU')
  })

  it('has correct link URLs', () => {
    const wrapper = mount(AsuHeader)
    const navLinks = wrapper.findAll('.asu-nav-link')
    
    expect(navLinks[0].attributes('href')).toBe('https://www.asu.edu/academics')
    expect(navLinks[1].attributes('href')).toBe('https://www.asu.edu/admission')
    expect(navLinks[2].attributes('href')).toBe('https://www.asu.edu/research')
    expect(navLinks[3].attributes('href')).toBe('https://www.asu.edu/athletics')
    expect(navLinks[4].attributes('href')).toBe('https://my.asu.edu')
  })

  it('opens links in new tab', () => {
    const wrapper = mount(AsuHeader)
    const navLinks = wrapper.findAll('.asu-nav-link')
    
    navLinks.forEach(link => {
      expect(link.attributes('target')).toBe('_blank')
      expect(link.attributes('rel')).toBe('noopener')
    })
  })

  it('has primary styling on My ASU link', () => {
    const wrapper = mount(AsuHeader)
    const myAsuLink = wrapper.findAll('.asu-nav-link')[4]
    expect(myAsuLink.classes()).toContain('asu-nav-link-primary')
  })

  it('logo links to ASU homepage', () => {
    const wrapper = mount(AsuHeader)
    const logoLink = wrapper.find('.asu-logo-link')
    expect(logoLink.attributes('href')).toBe('https://www.asu.edu')
    expect(logoLink.attributes('target')).toBe('_blank')
  })
})
