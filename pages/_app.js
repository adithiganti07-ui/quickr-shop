import { createContext, useContext, useState } from 'react'

const CartContext = createContext()

export function useCart() {
  return useContext(CartContext)
}

export default function App({ Component, pageProps }) {
  const [cart, setCart] = useState({})

  const addToCart = (product) => {
    setCart(prev => ({ ...prev, [product.id]: { ...product, qty: (prev[product.id]?.qty || 0) + 1 } }))
  }

  const removeFromCart = (id) => {
    setCart(prev => {
      const updated = { ...prev }
      if (updated[id].qty > 1) updated[id] = { ...updated[id], qty: updated[id].qty - 1 }
      else delete updated[id]
      return updated
    })
  }

  const clearCart = () => setCart({})

  const totalItems = Object.values(cart).reduce((a, b) => a + b.qty, 0)
  const totalPrice = Object.values(cart).reduce((sum, item) => sum + item.price * item.qty, 0)

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, totalItems, totalPrice }}>
      <Component {...pageProps} />
    </CartContext.Provider>
  )
}
