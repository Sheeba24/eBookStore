import { useState } from 'react'
import { useCart } from '../context/CartContext'

const INITIAL_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  address: '',
  city: '',
  state: '',
  zip: '',
  cardNumber: '',
  expiry: '',
  cvv: '',
}

function FormField({ label, id, type = 'text', value, onChange, placeholder, autoComplete }) {
  return (
    <div className="form-field">
      <label htmlFor={id} className="form-label">{label}</label>
      <input
        id={id}
        type={type}
        className="form-input"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required
      />
    </div>
  )
}

export default function Checkout() {
  const { state, dispatch, subtotal } = useCart()
  const { checkoutOpen, orderComplete, items } = state
  const [form, setForm] = useState(INITIAL_FORM)
  const [step, setStep] = useState('shipping') // 'shipping' | 'payment'
  const [errors, setErrors] = useState([])

  if (!checkoutOpen && !orderComplete) return null

  const shipping = subtotal >= 25 ? 0 : 3.99
  const total = subtotal + shipping

  const set = field => val => setForm(f => ({ ...f, [field]: val }))

  function validateShipping() {
    const missing = []
    if (!form.firstName.trim()) missing.push('First name')
    if (!form.lastName.trim()) missing.push('Last name')
    if (!form.email.trim()) missing.push('Email')
    if (!form.address.trim()) missing.push('Address')
    if (!form.city.trim()) missing.push('City')
    if (!form.state.trim()) missing.push('State')
    if (!form.zip.trim()) missing.push('ZIP code')
    return missing
  }

  function validatePayment() {
    const missing = []
    if (!form.cardNumber.trim()) missing.push('Card number')
    if (!form.expiry.trim()) missing.push('Expiry')
    if (!form.cvv.trim()) missing.push('CVV')
    return missing
  }

  function handleNext() {
    const errs = validateShipping()
    if (errs.length) { setErrors(errs); return }
    setErrors([])
    setStep('payment')
  }

  function handlePlaceOrder(e) {
    e.preventDefault()
    const errs = validatePayment()
    if (errs.length) { setErrors(errs); return }
    setErrors([])
    dispatch({ type: 'ORDER_COMPLETE' })
    setForm(INITIAL_FORM)
    setStep('shipping')
  }

  if (orderComplete) {
    return (
      <>
        <div className="overlay" onClick={() => dispatch({ type: 'RESET_ORDER' })} aria-hidden="true" />
        <div className="checkout-panel" role="dialog" aria-modal="true" aria-label="Order confirmation">
          <div className="order-success">
            <div className="success-icon">✓</div>
            <h2>Order Placed!</h2>
            <p>Thank you for your purchase. A confirmation email would be sent in a real app.</p>
            <button className="btn-primary" onClick={() => dispatch({ type: 'RESET_ORDER' })}>
              Back to Shop
            </button>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <div className="overlay" onClick={() => dispatch({ type: 'CLOSE_CHECKOUT' })} aria-hidden="true" />
      <div className="checkout-panel" role="dialog" aria-modal="true" aria-label="Checkout">
        <div className="checkout-inner">
          {/* Left: form */}
          <section className="checkout-form-section">
            <div className="checkout-header">
              <h2 className="checkout-title">Checkout</h2>
              <button className="close-btn" onClick={() => dispatch({ type: 'CLOSE_CHECKOUT' })} aria-label="Close checkout">✕</button>
            </div>

            {/* Steps */}
            <div className="checkout-steps">
              <span className={`checkout-step${step === 'shipping' ? ' checkout-step--active' : ''}`}>1. Shipping</span>
              <span className="step-sep">›</span>
              <span className={`checkout-step${step === 'payment' ? ' checkout-step--active' : ''}`}>2. Payment</span>
            </div>

            {errors.length > 0 && (
              <div className="form-errors" role="alert">
                <strong>Please fill in:</strong>
                <ul>{errors.map(e => <li key={e}>{e}</li>)}</ul>
              </div>
            )}

            <form onSubmit={step === 'payment' ? handlePlaceOrder : e => { e.preventDefault(); handleNext() }}>
              {step === 'shipping' && (
                <fieldset className="form-section">
                  <legend className="form-section-title">Shipping Details</legend>
                  <div className="form-row">
                    <FormField label="First name" id="firstName" value={form.firstName} onChange={set('firstName')} placeholder="Jane" autoComplete="given-name" />
                    <FormField label="Last name" id="lastName" value={form.lastName} onChange={set('lastName')} placeholder="Smith" autoComplete="family-name" />
                  </div>
                  <FormField label="Email" id="email" type="email" value={form.email} onChange={set('email')} placeholder="jane@example.com" autoComplete="email" />
                  <FormField label="Address" id="address" value={form.address} onChange={set('address')} placeholder="123 Main Street" autoComplete="street-address" />
                  <div className="form-row form-row--3">
                    <FormField label="City" id="city" value={form.city} onChange={set('city')} placeholder="Springfield" autoComplete="address-level2" />
                    <FormField label="State" id="state" value={form.state} onChange={set('state')} placeholder="IL" autoComplete="address-level1" />
                    <FormField label="ZIP" id="zip" value={form.zip} onChange={set('zip')} placeholder="62701" autoComplete="postal-code" />
                  </div>
                  <button type="submit" className="btn-primary full-width">Continue to Payment →</button>
                </fieldset>
              )}

              {step === 'payment' && (
                <fieldset className="form-section">
                  <legend className="form-section-title">Payment Details</legend>
                  <p className="payment-note">This is a demo — no real payment is processed.</p>
                  <FormField label="Card number" id="cardNumber" value={form.cardNumber} onChange={set('cardNumber')} placeholder="4242 4242 4242 4242" autoComplete="cc-number" />
                  <div className="form-row">
                    <FormField label="Expiry (MM/YY)" id="expiry" value={form.expiry} onChange={set('expiry')} placeholder="08/27" autoComplete="cc-exp" />
                    <FormField label="CVV" id="cvv" value={form.cvv} onChange={set('cvv')} placeholder="123" autoComplete="cc-csc" />
                  </div>
                  <div className="form-action-row">
                    <button type="button" className="btn-secondary" onClick={() => { setStep('shipping'); setErrors([]) }}>← Back</button>
                    <button type="submit" className="btn-primary">Place Order</button>
                  </div>
                </fieldset>
              )}
            </form>
          </section>

          {/* Right: order summary */}
          <aside className="checkout-summary">
            <h3 className="summary-heading">Order Summary</h3>
            <ul className="checkout-items">
              {items.map(({ book, quantity }) => (
                <li key={book.id} className="checkout-item">
                  <img src={book.cover} alt={book.title} className="checkout-item-img" />
                  <div className="checkout-item-detail">
                    <span className="checkout-item-title">{book.title}</span>
                    <span className="checkout-item-qty">×{quantity}</span>
                  </div>
                  <span className="checkout-item-price">${(book.price * quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <div className="checkout-totals">
              <div className="summary-row">
                <span>Subtotal</span><span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? <span className="free-tag">Free</span> : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="summary-row summary-total">
                <span>Total</span><span>${total.toFixed(2)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}
