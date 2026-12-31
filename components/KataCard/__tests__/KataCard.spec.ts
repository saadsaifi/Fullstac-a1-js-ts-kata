import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import KataCard from '../KataCard.vue'

const base = { title: 'Marble Tile', price: 24.5 }

describe('KataCard', () => {
  it('renders title and formatted price', () => {
    const wrapper = mount(KataCard, { props: base })
    expect(wrapper.text()).toContain('Marble Tile')
    expect(wrapper.get('[data-testid="kata-card-price"]').text()).toBe('£24.50')
  })

  it('emits add when the button is clicked', async () => {
    const wrapper = mount(KataCard, { props: base })
    await wrapper.get('button').trigger('click')
    expect(wrapper.emitted('add')).toHaveLength(1)
  })

  it('disables the button and says out of stock when not in stock', () => {
    const wrapper = mount(KataCard, { props: { ...base, inStock: false } })
    expect(wrapper.text()).toContain('Out of stock')
    expect(wrapper.get('button').attributes('disabled')).toBeDefined()
  })

  describe('defaults', () => {
    it('is in stock with an enabled button when inStock is not passed', () => {
      const wrapper = mount(KataCard, { props: base })
      expect(wrapper.text()).toContain('In stock')
      expect(wrapper.text()).not.toContain('Out of stock')
      expect(wrapper.get('button').attributes('disabled')).toBeUndefined()
    })

    it('does not render a description or rating block by default', () => {
      const wrapper = mount(KataCard, { props: base })
      expect(wrapper.find('p').exists()).toBe(false)
      expect(wrapper.findComponent({ name: 'SfRating' }).exists()).toBe(false)
      expect(wrapper.findComponent({ name: 'SfCounter' }).exists()).toBe(false)
    })
  })

  describe('description', () => {
    it('renders the description when provided', () => {
      const wrapper = mount(KataCard, { props: { ...base, description: 'Polished finish' } })
      expect(wrapper.get('p').text()).toBe('Polished finish')
    })
  })

  describe('price', () => {
    it.each([
      [10, '£10.00'],
      [24.5, '£24.50'],
      [9.999, '£10.00'],
    ])('formats %s as %s', (price, expected) => {
      const wrapper = mount(KataCard, { props: { title: 'Tile', price } })
      expect(wrapper.get('[data-testid="kata-card-price"]').text()).toBe(expected)
    })
  })

  describe('rating', () => {
    it('renders the rating block when rating is set', () => {
      const wrapper = mount(KataCard, { props: { ...base, rating: 4, ratingCount: 12 } })
      expect(wrapper.findComponent({ name: 'SfRating' }).exists()).toBe(true)
      expect(wrapper.findComponent({ name: 'SfCounter' }).text()).toBe('12')
    })

    it('shows a rating count of 0 when ratingCount is not passed', () => {
      const wrapper = mount(KataCard, { props: { ...base, rating: 3 } })
      expect(wrapper.findComponent({ name: 'SfCounter' }).text()).toBe('0')
    })

    it('renders the rating block when rating is 0', () => {
      const wrapper = mount(KataCard, { props: { ...base, rating: 0 } })
      expect(wrapper.findComponent({ name: 'SfRating' }).exists()).toBe(true)
    })
  })

  describe('add event', () => {
    it('does not emit add when the button is disabled', async () => {
      const wrapper = mount(KataCard, { props: { ...base, inStock: false } })
      await wrapper.get('button').trigger('click')
      expect(wrapper.emitted('add')).toBeUndefined()
    })
  })
})
