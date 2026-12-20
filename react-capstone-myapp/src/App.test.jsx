import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'
import { cartReducer } from './cartReducer'

const cartProduct = {
  id: 'aura-one',
  name: 'Aura One',
  category: 'Wireless speaker',
  price: 349,
  color: 'Chalk',
  quantity: 1,
  image: null,
}

function renderAt(path = '/', cart = []) {
  window.history.replaceState({}, '', path)
  localStorage.setItem('sol-audio-cart', JSON.stringify(cart))
  return render(<App />)
}

beforeEach(() => {
  window.history.replaceState({}, '', '/')
  localStorage.clear()
})

describe('store pages', () => {
  it('renders the home page heading', () => {
    renderAt()

    expect(screen.getByRole('heading', { name: /sound that\s*feels like home/i })).toBeInTheDocument()
  })

  it('navigates to the shop when its navigation link is clicked', async () => {
    const user = userEvent.setup()
    renderAt()

    await user.click(screen.getByRole('link', { name: 'Shop', exact: true }))

    expect(screen.getByRole('heading', { name: /good things\s*sound better/i })).toBeInTheDocument()
  })

  it('shows a validation error when checkout is submitted with a blank email', async () => {
    const user = userEvent.setup()
    renderAt('/cart', [cartProduct])

    await user.click(screen.getByRole('button', { name: /continue to checkout/i }))

    expect(screen.getByRole('alert')).toHaveTextContent('Enter your email address to continue.')
  })

  it('accepts a typed email and displays checkout confirmation', async () => {
    const user = userEvent.setup()
    renderAt('/cart', [cartProduct])
    const emailInput = screen.getByRole('textbox', { name: /email address/i })

    await user.type(emailInput, 'listener@example.com')
    expect(emailInput).toHaveValue('listener@example.com')
    await user.click(screen.getByRole('button', { name: /continue to checkout/i }))

    expect(screen.getByRole('status')).toHaveTextContent('checkout is coming soon')
  })

  it('adds a product to the bag from its detail page', async () => {
    const user = userEvent.setup()
    renderAt()

    await user.click(screen.getByRole('link', { name: 'Aura One', exact: true }))
    await user.click(screen.getByRole('button', { name: /add to bag/i }))

    expect(screen.getByRole('link', { name: 'Shopping bag, 1 items' })).toBeInTheDocument()
  })

  it('shows the not-found page for an unknown URL', () => {
    renderAt('/does-not-exist')

    expect(screen.getByRole('heading', { name: /we couldn't\s*find that one/i })).toBeInTheDocument()
  })
})

describe('cartReducer', () => {
  it('adds a product and increments its quantity when added again', () => {
    const once = cartReducer([], { type: 'add', product: cartProduct })
    const twice = cartReducer(once, { type: 'add', product: cartProduct })

    expect(once).toEqual([{ ...cartProduct, quantity: 1 }])
    expect(twice[0].quantity).toBe(2)
  })

  it('updates quantity and removes an item when quantity reaches zero', () => {
    const cart = [{ ...cartProduct, quantity: 2 }]
    const updated = cartReducer(cart, { type: 'updateQuantity', id: 'aura-one', quantity: 3 })
    const removed = cartReducer(updated, { type: 'updateQuantity', id: 'aura-one', quantity: 0 })

    expect(updated[0].quantity).toBe(3)
    expect(removed).toEqual([])
  })

  it('removes only the selected product', () => {
    const cart = [cartProduct, { ...cartProduct, id: 'studio-two' }]

    expect(cartReducer(cart, { type: 'remove', id: 'aura-one' })).toEqual([
      { ...cartProduct, id: 'studio-two' },
    ])
  })
})
