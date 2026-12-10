export function QuantityControl({
  name,
  value,
  onChange,
  onBlur,
  onDecrease,
  onIncrease,
  decreaseDisabled,
}) {
  return (
    <div className="quantity-control">
      <button
        type="button"
        aria-label={'Decrease quantity for ' + name}
        onClick={onDecrease}
        disabled={decreaseDisabled}
      >
        −
      </button>
      <input
        type="number"
        min="1"
        step="1"
        inputMode="numeric"
        aria-label={'Quantity for ' + name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
      />
      <button
        type="button"
        aria-label={'Increase quantity for ' + name}
        onClick={onIncrease}
      >
        +
      </button>
    </div>
  )
}
