const catalogUrl =
  'https://dummyjson.com/products/category/kitchen-accessories?limit=12&select=id,title,price,thumbnail'
const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

export async function fetchProducts(signal) {
  const response = await fetch(catalogUrl, { signal })
  if (!response.ok) throw new Error('Could not load kitchen goods')

  const { products } = await response.json()
  if (!Array.isArray(products)) throw new Error('Invalid product catalog')

  return products
}

export function formatPrice(amount) {
  return currency.format(amount)
}

export function readQuantity(value) {
  const quantity = Number(value)
  return Number.isSafeInteger(quantity) && quantity > 0 ? quantity : null
}
