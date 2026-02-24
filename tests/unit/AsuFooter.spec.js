import { mount } from '@vue/test-utils'
import AsuFooter from '@/components/AsuFooter.vue'

describe('AsuFooter.vue', () => {
  it('renders the ASU footer', () => {
    const wrapper = mount(AsuFooter)
    expect(wrapper.find('.asu-footer').exists()).toBe(true)
  })

  it('displays four main sections', () => {
    const wrapper = mount(AsuFooter)
    const sections = wrapper.findAll('.asu-footer-section')
    expect(sections.length).toBe(4)
  })

  it('has correct section headings', () => {
    const wrapper = mount(AsuFooter)
    const headings = wrapper.findAll('.asu-footer-heading')
    
    expect(headings[0].text()).toBe('About ASU')
    expect(headings[1].text()).toBe('Colleges & Schools')
    expect(headings[2].text()).toBe('Resources')
    expect(headings[3].text()).toBe('Connect')
  })

  it('displays copyright with current year', () => {
    const wrapper = mount(AsuFooter)
    const currentYear = new Date().getFullYear()
    const copyright = wrapper.find('.asu-footer-copyright')
    
    expect(copyright.text()).toContain(currentYear.toString())
    expect(copyright.text()).toContain('Arizona Board of Regents')
  })

  it('has legal links in footer bottom', () => {
    const wrapper = mount(AsuFooter)
    const legalLinks = wrapper.findAll('.asu-footer-legal-links a')
    
    expect(legalLinks.length).toBeGreaterThan(0)
    expect(legalLinks.some(link => link.text() === 'Accessibility')).toBe(true)
    expect(legalLinks.some(link => link.text() === 'Privacy')).toBe(true)
  })

  it('all links open in new tab', () => {
    const wrapper = mount(AsuFooter)
    const allLinks = wrapper.findAll('a')
    
    allLinks.forEach(link => {
      expect(link.attributes('target')).toBe('_blank')
      expect(link.attributes('rel')).toBe('noopener')
    })
  })

  it('has About ASU section with links', () => {
    const wrapper = mount(AsuFooter)
    const sections = wrapper.findAll('.asu-footer-section')
    const aboutSection = sections[0]
    const links = aboutSection.findAll('a')
    
    expect(links.length).toBeGreaterThan(0)
    expect(links.some(link => link.text() === 'About ASU')).toBe(true)
  })

  it('has Colleges & Schools section with links', () => {
    const wrapper = mount(AsuFooter)
    const sections = wrapper.findAll('.asu-footer-section')
    const collegesSection = sections[1]
    const links = collegesSection.findAll('a')
    
    expect(links.length).toBeGreaterThan(0)
    expect(links.some(link => link.text() === 'All Colleges')).toBe(true)
  })

  it('has Resources section with links', () => {
    const wrapper = mount(AsuFooter)
    const sections = wrapper.findAll('.asu-footer-section')
    const resourcesSection = sections[2]
    const links = resourcesSection.findAll('a')
    
    expect(links.length).toBeGreaterThan(0)
    expect(links.some(link => link.text() === 'My ASU')).toBe(true)
  })

  it('has Connect section with social media links', () => {
    const wrapper = mount(AsuFooter)
    const sections = wrapper.findAll('.asu-footer-section')
    const connectSection = sections[3]
    const links = connectSection.findAll('a')
    
    expect(links.length).toBeGreaterThan(0)
    expect(links.some(link => link.text() === 'Facebook')).toBe(true)
    expect(links.some(link => link.text() === 'Twitter')).toBe(true)
  })

  it('has footer bottom section', () => {
    const wrapper = mount(AsuFooter)
    expect(wrapper.find('.asu-footer-bottom').exists()).toBe(true)
  })
})
