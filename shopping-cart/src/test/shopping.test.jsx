import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { App } from '../App.jsx'

const products = [
  {
    id: 48,
    title: 'Bamboo Spatula',
    price: 7.99,
    thumbnail: 'https://example.test/spatula.webp',
  },
  {
    id: 54,
    title: 'Citrus Squeezer',
    price: 8.99,
    thumbnail: 'https://example.test/squeezer.webp',
  },
]

function catalogResponse(entries = products) {
  return { ok: true, json: async () => ({ products: entries }) }
}

function renderApp(initialPage = '/') {
  render(
    <MemoryRouter initialEntries={[initialPage]}>
      <App />
    </MemoryRouter>,
  )
}

function cartLink() {
  return screen.getByRole('link', { name: /^Cart/ })
}

function productCard(title) {
  return screen.findByRole('article', { name: title })
}

function addButton(card) {
  return within(card).getByRole('button', { name: 'Add to cart' })
}

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(catalogResponse()))
})

describe('shopping with Mise', () => {
  it('opens the shop from the home page and shows products from the catalog', async () => {
    renderApp()
    expect(
      screen.getByRole('heading', { level: 1, name: /good tools/i }),
    ).toBeVisible()
    expect(
      screen.getByRole('navigation', { name: 'Main navigation' }),
    ).toBeVisible()

    fireEvent.click(screen.getByRole('link', { name: 'Shop kitchen goods' }))

    expect(screen.getByRole('heading', { name: 'Kitchen goods' })).toBeVisible()
    expect(
      within(await productCard('Bamboo Spatula')).getByText('$7.99'),
    ).toBeVisible()
    expect(await productCard('Citrus Squeezer')).toBeVisible()
    expect(cartLink()).toHaveAccessibleName('Cart')
  })

  it('shows a loading state while the catalog request is pending', async () => {
    let finishRequest
    fetch.mockImplementation(
      () =>
        new Promise((resolve) => {
          finishRequest = resolve
        }),
    )
    renderApp('/shop')

    expect(screen.getByRole('status')).toHaveTextContent(
      'Loading kitchen goods',
    )
    finishRequest(catalogResponse())
    expect(await productCard('Bamboo Spatula')).toBeVisible()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('accepts typed quantities, adjusts them with buttons, and keeps product inputs independent', async () => {
    renderApp('/shop')
    const card = await productCard('Bamboo Spatula')
    const quantity = within(card).getByRole('spinbutton')
    const decrease = within(card).getByRole('button', {
      name: /decrease quantity/i,
    })
    const increase = within(card).getByRole('button', {
      name: /increase quantity/i,
    })

    expect(decrease).toBeDisabled()
    fireEvent.change(quantity, { target: { value: '4' } })
    fireEvent.click(increase)
    expect(quantity).toHaveValue(5)
    fireEvent.click(decrease)
    expect(quantity).toHaveValue(4)
    expect(
      within(await productCard('Citrus Squeezer')).getByRole('spinbutton'),
    ).toHaveValue(1)

    fireEvent.click(addButton(card))
    expect(cartLink()).toHaveAccessibleName('Cart (4 items)')
  })

  it('prevents adding blank, zero, negative, and fractional quantities', async () => {
    renderApp('/shop')
    const card = await productCard('Bamboo Spatula')
    const quantity = within(card).getByRole('spinbutton')

    for (const value of ['', '0', '-2', '1.5']) {
      fireEvent.change(quantity, { target: { value } })
      expect(addButton(card)).toBeDisabled()
      expect(cartLink()).toHaveAccessibleName('Cart')
    }

    fireEvent.change(quantity, { target: { value: '2' } })
    fireEvent.click(addButton(card))
    expect(cartLink()).toHaveAccessibleName('Cart (2 items)')
  })

  it('merges repeat additions, keeps other products separate, and retains the cart across pages', async () => {
    renderApp('/shop')
    const spatula = await productCard('Bamboo Spatula')
    const squeezer = await productCard('Citrus Squeezer')
    fireEvent.click(addButton(spatula))
    fireEvent.change(within(spatula).getByRole('spinbutton'), {
      target: { value: '2' },
    })
    fireEvent.click(addButton(spatula))
    fireEvent.click(addButton(squeezer))

    expect(cartLink()).toHaveAccessibleName('Cart (4 items)')
    fireEvent.click(screen.getByRole('link', { name: 'Home', exact: true }))
    expect(cartLink()).toHaveAccessibleName('Cart (4 items)')
    fireEvent.click(cartLink())

    expect(screen.getByRole('heading', { name: 'Your cart' })).toBeVisible()
    const rows = within(
      screen.getByRole('list', { name: 'Cart items' }),
    ).getAllByRole('listitem')
    expect(rows).toHaveLength(2)
    expect(
      screen.getByRole('spinbutton', { name: 'Quantity for Bamboo Spatula' }),
    ).toHaveValue(3)
    expect(
      screen.getByRole('spinbutton', { name: 'Quantity for Citrus Squeezer' }),
    ).toHaveValue(1)
    expect(screen.getByText('$32.96')).toBeVisible()
  })

  it('updates totals on the cart page and removes items with either removal control', async () => {
    renderApp('/shop')
    fireEvent.click(addButton(await productCard('Bamboo Spatula')))
    fireEvent.click(addButton(await productCard('Citrus Squeezer')))
    fireEvent.click(cartLink())

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Increase quantity for Bamboo Spatula',
      }),
    )
    expect(cartLink()).toHaveAccessibleName('Cart (3 items)')
    expect(screen.getByText('$24.97')).toBeVisible()

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Decrease quantity for Bamboo Spatula',
      }),
    )
    expect(cartLink()).toHaveAccessibleName('Cart (2 items)')
    fireEvent.click(
      screen.getByRole('button', {
        name: 'Decrease quantity for Bamboo Spatula',
      }),
    )
    expect(
      screen.queryByRole('heading', { name: 'Bamboo Spatula' }),
    ).not.toBeInTheDocument()
    expect(cartLink()).toHaveAccessibleName('Cart (1 item)')

    fireEvent.click(
      screen.getByRole('button', { name: 'Remove Citrus Squeezer' }),
    )
    expect(screen.getByText('Your cart is empty.')).toBeVisible()
    expect(cartLink()).toHaveAccessibleName('Cart')
  })

  it('allows a quantity to be typed in the cart without clearing it during edits', async () => {
    renderApp('/shop')
    fireEvent.click(addButton(await productCard('Bamboo Spatula')))
    fireEvent.click(cartLink())
    const quantity = screen.getByRole('spinbutton', {
      name: 'Quantity for Bamboo Spatula',
    })

    fireEvent.change(quantity, { target: { value: '' } })
    expect(cartLink()).toHaveAccessibleName('Cart (1 item)')
    fireEvent.change(quantity, { target: { value: '6' } })
    expect(cartLink()).toHaveAccessibleName('Cart (6 items)')
    expect(screen.getByText('$47.94')).toBeVisible()

    fireEvent.change(quantity, { target: { value: '0' } })
    fireEvent.blur(quantity)
    expect(quantity).toHaveValue(6)
  })

  it('recovers from a failed catalog request when the shopper retries', async () => {
    fetch.mockResolvedValueOnce({ ok: false, status: 503 })
    renderApp('/shop')

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'We couldn’t load the shop.',
    )
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(await productCard('Bamboo Spatula')).toBeVisible()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('shows an empty catalog message when there are no products', async () => {
    fetch.mockResolvedValue(catalogResponse([]))
    renderApp('/shop')

    expect(
      await screen.findByText('No products are available right now.'),
    ).toBeVisible()
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
  })
})
