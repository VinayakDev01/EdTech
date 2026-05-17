import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: JSON.parse(localStorage.getItem('cartItems')) || [],
  totalItems: 0,
  totalPrice: 0,
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Add to cart
    addToCart: (state, action) => {
      const itemExists = state.items.find((item) => item.id === action.payload.id)
      if (!itemExists) {
        state.items.push(action.payload)
      }
      state.totalItems = state.items.length
      state.totalPrice = state.items.reduce((sum, item) => sum + item.price, 0)
      localStorage.setItem('cartItems', JSON.stringify(state.items))
    },

    // Remove from cart
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload)
      state.totalItems = state.items.length
      state.totalPrice = state.items.reduce((sum, item) => sum + item.price, 0)
      localStorage.setItem('cartItems', JSON.stringify(state.items))
    },

    // Clear cart
    clearCart: (state) => {
      state.items = []
      state.totalItems = 0
      state.totalPrice = 0
      localStorage.removeItem('cartItems')
    },

    // Initialize cart from localStorage
    initializeCart: (state) => {
      state.totalItems = state.items.length
      state.totalPrice = state.items.reduce((sum, item) => sum + item.price, 0)
    },
  },
})

export const { addToCart, removeFromCart, clearCart, initializeCart } = cartSlice.actions
export default cartSlice.reducer
