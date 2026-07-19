import { createContext, useContext, useReducer } from 'react'

const CartContext = createContext(null)

const initialState = {
  items: [],      // [{ book, quantity }]
  isOpen: false,
  checkoutOpen: false,
  orderComplete: false,
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find(i => i.book.id === action.book.id)
      if (existing) {
        return {
          ...state,
          items: state.items.map(i =>
            i.book.id === action.book.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        }
      }
      return { ...state, items: [...state.items, { book: action.book, quantity: 1 }] }
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter(i => i.book.id !== action.id) }
    case 'UPDATE_QTY': {
      if (action.quantity <= 0) {
        return { ...state, items: state.items.filter(i => i.book.id !== action.id) }
      }
      return {
        ...state,
        items: state.items.map(i =>
          i.book.id === action.id ? { ...i, quantity: action.quantity } : i
        ),
      }
    }
    case 'OPEN_CART':
      return { ...state, isOpen: true }
    case 'CLOSE_CART':
      return { ...state, isOpen: false }
    case 'OPEN_CHECKOUT':
      return { ...state, checkoutOpen: true }
    case 'CLOSE_CHECKOUT':
      return { ...state, checkoutOpen: false }
    case 'ORDER_COMPLETE':
      return { ...initialState, orderComplete: true }
    case 'RESET_ORDER':
      return { ...state, orderComplete: false }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0)
  const subtotal = state.items.reduce((sum, i) => sum + i.book.price * i.quantity, 0)

  return (
    <CartContext.Provider value={{ state, dispatch, totalItems, subtotal }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
