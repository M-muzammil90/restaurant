import { createContext, useContext, useReducer, useEffect } from 'react'
import { DELIVERY_FEE, TAX_RATE, FREE_DELIVERY_THRESHOLD } from '../constants'

const CartContext = createContext(null)

const initialState = {
  items: [],
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const exists = state.items.find((i) => i.id === action.payload.id)
      if (exists) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        }
      }
      return { ...state, items: [...state.items, { ...action.payload, quantity: 1 }] }
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter((i) => i.id !== action.payload) }
    case 'INCREASE_QTY':
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.payload ? { ...i, quantity: i.quantity + 1 } : i
        ),
      }
    case 'DECREASE_QTY':
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.payload
            ? { ...i, quantity: Math.max(1, i.quantity - 1) }
            : i
        ),
      }
    case 'CLEAR_CART':
      return { ...state, items: [] }
    case 'LOAD_CART':
      return { ...state, items: action.payload }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  // Persist to localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('ld_cart')
      if (saved) dispatch({ type: 'LOAD_CART', payload: JSON.parse(saved) })
    } catch {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem('ld_cart', JSON.stringify(state.items))
    } catch {}
  }, [state.items])

  const addItem      = (item)  => dispatch({ type: 'ADD_ITEM',     payload: item })
  const removeItem   = (id)    => dispatch({ type: 'REMOVE_ITEM',  payload: id })
  const increaseQty  = (id)    => dispatch({ type: 'INCREASE_QTY', payload: id })
  const decreaseQty  = (id)    => dispatch({ type: 'DECREASE_QTY', payload: id })
  const clearCart    = ()      => dispatch({ type: 'CLEAR_CART' })

  const itemCount  = state.items.reduce((s, i) => s + i.quantity, 0)
  const subtotal   = state.items.reduce((s, i) => s + i.price * i.quantity, 0)
  const delivery   = subtotal === 0 ? 0 : subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE
  const tax        = Math.round(subtotal * TAX_RATE)
  const total      = subtotal + delivery + tax

  const isInCart   = (id) => state.items.some((i) => i.id === id)
  const getQty     = (id) => state.items.find((i) => i.id === id)?.quantity ?? 0

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        itemCount,
        subtotal,
        delivery,
        tax,
        total,
        isInCart,
        getQty,
        addItem,
        removeItem,
        increaseQty,
        decreaseQty,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
