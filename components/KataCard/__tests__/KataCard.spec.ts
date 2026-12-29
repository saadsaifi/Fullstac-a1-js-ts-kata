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
})
