import { configureStore } from '@reduxjs/toolkit'
import builderReducer from './builderSlice'
import cartReducer from './cartSlice'

export const store = configureStore({
  reducer: {
    builder: builderReducer,
    cart: cartReducer,
  },
})

