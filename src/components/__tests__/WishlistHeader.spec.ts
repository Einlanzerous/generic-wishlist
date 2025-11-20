import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import WishlistHeader from '../WishlistHeader.vue'

describe('WishlistHeader', () => {
  it('renders properly', () => {
    const wrapper = mount(WishlistHeader, { props: { title: 'My Wishlist' } })
    expect(wrapper.text()).toContain('Share')
    expect(wrapper.find('h1').text()).toBe('My Wishlist')
  })

  it('emits update:title event when title is changed', async () => {
    const wrapper = mount(WishlistHeader, { props: { title: 'My Wishlist' } })
    const titleInput = wrapper.find('h1')

    // Simulate text change
    titleInput.element.textContent = 'New Title'
    await titleInput.trigger('blur')

    expect(wrapper.emitted('update:title')).toBeTruthy()
    expect(wrapper.emitted('update:title')![0]).toEqual(['New Title'])
  })

  it('emits share event', async () => {
    const wrapper = mount(WishlistHeader, { props: { title: 'My Wishlist' } })
    const shareButton = wrapper.findAll('button')[0]

    await shareButton.trigger('click')
    expect(wrapper.emitted('share')).toBeTruthy()
  })
})
