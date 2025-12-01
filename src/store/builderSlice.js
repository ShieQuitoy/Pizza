import { createSlice } from '@reduxjs/toolkit'
import { pizzas } from '../data/pizzas'

const initialPizzaId = pizzas[0]?.id ?? null

const initialState = {
  selectedPizzaId: initialPizzaId,
  size: 'medium',
  crust: 'classic',
  extras: [],
  note: '',
}

const builderSlice = createSlice({
  name: 'builder',
  initialState,
  reducers: {
    selectPizza(state, action) {
      state.selectedPizzaId = action.payload
    },
    setSize(state, action) {
      state.size = action.payload
    },
    setCrust(state, action) {
      state.crust = action.payload
    },
    toggleExtra(state, action) {
      const id = action.payload
      if (state.extras.includes(id)) {
        state.extras = state.extras.filter((extra) => extra !== id)
      } else {
        state.extras.push(id)
      }
    },
    setNote(state, action) {
      state.note = action.payload.slice(0, 120)
    },
    resetBuilder(state) {
      state.size = 'medium'
      state.crust = 'classic'
      state.extras = []
      state.note = ''
    },
  },
})

export const { selectPizza, setSize, setCrust, toggleExtra, setNote, resetBuilder } =
  builderSlice.actions

export default builderSlice.reducer

