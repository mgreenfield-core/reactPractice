import { useState } from 'react'
import { formatPrice, readQuantity } from '../products.js'
import { QuantityControl } from './QuantityControl.jsx'

export function CartItem({ item, updateQuantity }) {
  const [draft, setDraft] = useState(null)

  function changeInput(value) {
    setDraft(value)
    const quantity = readQuantity(value)
    if (quantity !== null) updateQuantity(item.id, quantity)
  }

  function stepQuantity(change) {
    setDraft(null)
    updateQuantity(item.id, item.quantity + change)
  }

  return (
    <li className="cart-item">
      <div className="cart-image">
        <img src={item.thumbnail} alt="" width="96" height="96" />
      </div>
      <div className="cart-item-details">
        <h2>{item.title}</h2>
        <p>{formatPrice(item.price)} each</p>
      </div>
      <div className="cart-item-actions">
        <QuantityControl
          name={item.title}
          value={draft ?? item.quantity}
          onChange={changeInput}
          onBlur={() => setDraft(null)}
          onDecrease={() => stepQuantity(-1)}
          onIncrease={() => stepQuantity(1)}
        />
        <button
          className="remove-button"
          type="button"
          aria-label={'Remove ' + item.title}
          onClick={() => updateQuantity(item.id, 0)}
        >
          Remove
        </button>
      </div>
    </li>
  )
}
