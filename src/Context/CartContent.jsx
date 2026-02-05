// import { createContext, useContext, useReducer, useEffect } from "react"

// const CartContext = createContext()

// const cartReducer = (state, action) => {

//   switch(action.type) {

//     case "ADD_TO_CART":
//       return [...state, action.payload]

//     case "REMOVE_FROM_CART":
//       return state.filter(item => item.id !== action.payload)

//     case "CLEAR_CART":
//       return []

//     default:
//       return state
//   }
// }
// export const CartProvider = ({ children }) => {}

// const [cart, dispatch] = useReducer(
//   cartReducer,
//   [],
//   () => {
//     const saved = localStorage.getItem("cart")
//     return saved ? JSON.parse(saved) : []
//   }
// )

// useEffect(() => {
//   localStorage.setItem("cart", JSON.stringify(cart))
// }, [cart])

// return (
//   <CartContext.Provider value={{ cart, dispatch }}>
//     {children}
//   </CartContext.Provider>
// )
// export const useCart = () => useContext(CartContext)
