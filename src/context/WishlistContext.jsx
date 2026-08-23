import { createContext, useContext, useState, useEffect } from 'react'

const WishlistContext = createContext(null)

export function WishlistProvider({ children }) {
  const [items, setItems] = useState([])

  useEffect(() => {
    try {
      const saved = localStorage.getItem('ld_wishlist')
      if (saved) setItems(JSON.parse(saved))
    } catch {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem('ld_wishlist', JSON.stringify(items))
    } catch {}
  }, [items])

  const toggle = (item) => {
    setItems((prev) =>
      prev.some((i) => i.id === item.id)
        ? prev.filter((i) => i.id !== item.id)
        : [...prev, item]
    )
  }

  const isWishlisted  = (id) => items.some((i) => i.id === id)
  const removeItem    = (id) => setItems((prev) => prev.filter((i) => i.id !== id))
  const clearWishlist = ()   => setItems([])

  return (
    <WishlistContext.Provider value={{ items, toggle, isWishlisted, removeItem, clearWishlist }}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist must be used inside WishlistProvider')
  return ctx
}
