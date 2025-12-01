import { createSlice, nanoid } from '@reduxjs/toolkit'
import { crustUpsell, extraToppings, pizzas, sizeAdjustments } from '../data/pizzas'

const findPizza = (id) => pizzas.find((pizza) => pizza.id === id)

const priceOfExtras = (extras) =>
  extras.reduce((sum, id) => {
    const extra = extraToppings.find((item) => item.id === id)
    return sum + (extra?.price ?? 0)
  }, 0)

const evaluateLine = ({ pizzaId, size, crust, extras }) => {
  const pizza = findPizza(pizzaId)
  if (!pizza) return 0
  return (
    pizza.basePrice +
    (sizeAdjustments[size] ?? 0) +
    (crustUpsell[crust] ?? 0) +
    priceOfExtras(extras)
  )
}

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
  },
  reducers: {
    addItem: {
      reducer(state, action) {
        state.items.push(action.payload)
      },
      prepare(payload) {
        return {
          payload: {
            ...payload,
            id: nanoid(),
          },
        }
      },
    },
    removeItem(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
    updateQuantity(state, action) {
      const { id, quantity } = action.payload
      state.items = state.items.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item,
      )
    },
    clearCart(state) {
      state.items = []
    },
  },
})

export const selectCartTotals = (state) => {
  const subtotal = state.cart.items.reduce((sum, item) => {
    const linePrice = evaluateLine(item)
    return sum + linePrice * item.quantity
  }, 0)
  const fees = subtotal * 0.07
  const total = subtotal + fees

  return {
    subtotal,
    fees,
    total,
  }
}

export const selectDocket = (state) =>
  state.cart.items.map((item) => {
    const pizza = findPizza(item.pizzaId)
    return {
      ...item,
      pizza,
      unitPrice: evaluateLine(item),
    }
  })

export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions

export default cartSlice.reducer

