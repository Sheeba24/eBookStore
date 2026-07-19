import { useCart } from '../context/CartContext'

export default function Cart() {
  const { state, dispatch, subtotal } = useCart()
  const { isOpen, items } = state

  if (!isOpen) return null

  const shipping = subtotal > 0 ? (subtotal >= 25 ? 0 : 3.99) : 0
  const total = subtotal + shipping

  return (
    <>
      <div className="overlay" onClick={() => dispatch({ type: 'CLOSE_CART' })} aria-hidden="true" />
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping cart">
        <div className="cart-drawer-header">
          <h2 className="cart-drawer-title">Your Cart</h2>
          <button
            className="close-btn"
            onClick={() => dispatch({ type: 'CLOSE_CART' })}
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty.</p>
            <button className="btn-secondary" onClick={() => dispatch({ type: 'CLOSE_CART' })}>
              Continue shopping
            </button>
          </div>
        ) : (
          <>
            <ul className="cart-items" aria-label="Cart items">
              {items.map(({ book, quantity }) => (
                <li key={book.id} className="cart-item">
                  <img src={book.cover} alt={book.title} className="cart-item-img" />
                  <div className="cart-item-info">
                    <p className="cart-item-title">{book.title}</p>
                    <p className="cart-item-author">{book.author}</p>
                    <div className="cart-item-controls">
                      <button
                        className="qty-btn"
                        onClick={() => dispatch({ type: 'UPDATE_QTY', id: book.id, quantity: quantity - 1 })}
                        aria-label="Decrease quantity"
                      >−</button>
                      <span className="qty-value" aria-label={`Quantity: ${quantity}`}>{quantity}</span>
                      <button
                        className="qty-btn"
                        onClick={() => dispatch({ type: 'UPDATE_QTY', id: book.id, quantity: quantity + 1 })}
                        aria-label="Increase quantity"
                      >+</button>
                    </div>
                  </div>
                  <div className="cart-item-right">
                    <span className="cart-item-price">${(book.price * quantity).toFixed(2)}</span>
                    <button
                      className="remove-btn"
                      onClick={() => dispatch({ type: 'REMOVE_ITEM', id: book.id })}
                      aria-label={`Remove ${book.title}`}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                      </svg>
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="cart-summary">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? <span className="free-tag">Free</span> : `$${shipping.toFixed(2)}`}</span>
              </div>
              {shipping > 0 && (
                <p className="free-shipping-note">Add ${(25 - subtotal).toFixed(2)} more for free shipping</p>
              )}
              <div className="summary-row summary-total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <button
                className="btn-primary checkout-cta"
                onClick={() => {
                  dispatch({ type: 'CLOSE_CART' })
                  dispatch({ type: 'OPEN_CHECKOUT' })
                }}
              >
                Proceed to Checkout
              </button>
              <button
                className="btn-secondary"
                onClick={() => dispatch({ type: 'CLOSE_CART' })}
              >
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
