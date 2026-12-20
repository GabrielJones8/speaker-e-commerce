export function cartReducer(state, action) {
  switch (action.type) {
    case 'add': {
      const existing = state.find((item) => item.id === action.product.id)

      return existing
        ? state.map((item) => item.id === action.product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item)
        : [...state, { ...action.product, quantity: 1 }]
    }
    case 'updateQuantity':
      return action.quantity < 1
        ? state.filter((item) => item.id !== action.id)
        : state.map((item) => item.id === action.id
          ? { ...item, quantity: action.quantity }
          : item)
    case 'remove':
      return state.filter((item) => item.id !== action.id)
    default:
      return state
  }
}
