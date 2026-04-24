import { useState } from 'react'
import Link from 'next/link'
import { useCart } from './_app'

const allProducts = [
  { id: 1, name: "Farm Fresh Eggs", price: 89, originalPrice: 120, category: "Groceries", tag: "Dairy & Eggs", emoji: "🥚", inStock: true, deliveryTime: "10 mins" },
  { id: 2, name: "Organic Milk 1L", price: 65, originalPrice: 80, category: "Groceries", tag: "Dairy & Eggs", emoji: "🥛", inStock: true, deliveryTime: "10 mins" },
  { id: 3, name: "Whole Wheat Bread", price: 45, originalPrice: 55, category: "Groceries", tag: "Bakery", emoji: "🍞", inStock: true, deliveryTime: "15 mins" },
  { id: 4, name: "Basmati Rice 1kg", price: 120, originalPrice: 150, category: "Groceries", tag: "Staples", emoji: "🍚", inStock: true, deliveryTime: "15 mins" },
  { id: 5, name: "Tomatoes 500g", price: 30, originalPrice: 45, category: "Groceries", tag: "Vegetables", emoji: "🍅", inStock: true, deliveryTime: "10 mins" },
  { id: 6, name: "Amul Butter 500g", price: 245, originalPrice: 280, category: "Groceries", tag: "Dairy & Eggs", emoji: "🧈", inStock: false, deliveryTime: "10 mins" },
  { id: 7, name: "Toor Dal 1kg", price: 140, originalPrice: 170, category: "Groceries", tag: "Staples", emoji: "🫘", inStock: true, deliveryTime: "15 mins" },
  { id: 8, name: "Banana Bunch", price: 40, originalPrice: 55, category: "Groceries", tag: "Fruits", emoji: "🍌", inStock: true, deliveryTime: "10 mins" },
  { id: 9, name: "White Cotton Tee", price: 299, originalPrice: 599, category: "Fashion", tag: "Tops", emoji: "👕", inStock: true, deliveryTime: "2 hrs" },
  { id: 10, name: "Slim Fit Jeans", price: 799, originalPrice: 1499, category: "Fashion", tag: "Bottoms", emoji: "👖", inStock: true, deliveryTime: "2 hrs" },
  { id: 11, name: "Running Sneakers", price: 999, originalPrice: 2499, category: "Fashion", tag: "Footwear", emoji: "👟", inStock: true, deliveryTime: "2 hrs" },
  { id: 12, name: "Canvas Tote Bag", price: 349, originalPrice: 699, category: "Fashion", tag: "Accessories", emoji: "👜", inStock: true, deliveryTime: "2 hrs" },
  { id: 13, name: "Floral Kurti", price: 449, originalPrice: 999, category: "Fashion", tag: "Tops", emoji: "👗", inStock: false, deliveryTime: "2 hrs" },
  { id: 14, name: "Sports Shorts", price: 249, originalPrice: 499, category: "Fashion", tag: "Bottoms", emoji: "🩳", inStock: true, deliveryTime: "2 hrs" },
  { id: 15, name: "Sunglasses", price: 599, originalPrice: 1299, category: "Fashion", tag: "Accessories", emoji: "🕶️", inStock: true, deliveryTime: "2 hrs" },
  { id: 16, name: "Casual Sandals", price: 499, originalPrice: 999, category: "Fashion", tag: "Footwear", emoji: "🩴", inStock: true, deliveryTime: "2 hrs" },
]

export default function Shop() {
  const { cart, addToCart, removeFromCart, totalItems } = useCart()
  const [category, setCategory] = useState("All")
  const [search, setSearch] = useState("")

  const filtered = allProducts.filter(p => {
    const matchCat = category === "All" || p.category === category
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <div style={{ minHeight: '100vh', background: '#f7f5f2', fontFamily: 'sans-serif' }}>

      {/* Nav */}
      <div style={{
        background: '#fff', borderBottom: '1px solid #eee',
        padding: '1rem 2rem', display: 'flex',
        alignItems: 'center', justifyContent: 'space-between',
        position: 'sticky', top: 0, zIndex: 100
      }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
          <span style={{ fontSize: '1.5rem' }}>⚡</span>
          <span style={{ fontWeight: 'bold', fontSize: '1.3rem', color: '#ff6b35' }}>Quickr</span>
        </Link>

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            padding: '0.5rem 1rem', borderRadius: '50px',
            border: '1.5px solid #eee', fontSize: '0.9rem',
            width: '260px', outline: 'none', background: '#f7f5f2'
          }}
        />

        <Link href="/cart" style={{
          background: totalItems > 0 ? '#ff6b35' : '#fff',
          color: totalItems > 0 ? '#fff' : '#333',
          border: '1.5px solid #ff6b35', borderRadius: '50px',
          padding: '0.5rem 1.25rem', fontWeight: 'bold',
          fontSize: '0.9rem', textDecoration: 'none'
        }}>
          🛒 {totalItems > 0 ? `Cart (${totalItems})` : 'Cart'}
        </Link>
      </div>

      <div style={{ display: 'flex', maxWidth: '1100px', margin: '0 auto', padding: '2rem 1rem', gap: '1.5rem' }}>

        {/* Sidebar */}
        <div style={{ width: '180px', flexShrink: 0 }}>
          <p style={{ fontWeight: 'bold', fontSize: '0.8rem', color: '#999', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
            Category
          </p>
          {["All", "Groceries", "Fashion"].map(cat => (
            <div key={cat} onClick={() => setCategory(cat)} style={{
              padding: '0.6rem 1rem', borderRadius: '8px',
              cursor: 'pointer', marginBottom: '0.4rem',
              background: category === cat ? '#fff3ee' : 'transparent',
              color: category === cat ? '#ff6b35' : '#555',
              fontWeight: category === cat ? 'bold' : 'normal',
              fontSize: '0.95rem',
              border: category === cat ? '1.5px solid #ff6b35' : '1.5px solid transparent'
            }}>
              {cat === "All" ? "🛍️ All" : cat === "Groceries" ? "🥦 Groceries" : "👗 Fashion"}
            </div>
          ))}

          <div style={{ marginTop: '2rem', background: '#fff', borderRadius: '12px', padding: '1rem', border: '1px solid #eee' }}>
            <p style={{ fontWeight: 'bold', fontSize: '0.75rem', color: '#999', marginBottom: '0.5rem' }}>DELIVERY INFO</p>
            <p style={{ fontSize: '0.8rem', color: '#666', lineHeight: 1.7 }}>
              ⚡ Groceries: 10-15 mins<br />
              👗 Fashion: 2 hours<br />
              🎁 Free above ₹500
            </p>
          </div>
        </div>

        {/* Products */}
        <div style={{ flex: 1 }}>
          <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p style={{ color: '#999', fontSize: '0.9rem' }}>{filtered.length} products</p>
            {search && <p style={{ color: '#ff6b35', fontSize: '0.9rem' }}>Results for "{search}"</p>}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: '1rem' }}>
            {filtered.map(p => {
              const qty = cart[p.id]?.qty || 0
              const discountPct = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)
              return (
                <div key={p.id} style={{
                  background: '#fff', borderRadius: '16px',
                  padding: '1.25rem', border: '1px solid #eee',
                  opacity: p.inStock ? 1 : 0.6, position: 'relative'
                }}>
                  {discountPct > 0 && (
                    <div style={{
                      position: 'absolute', top: '0.75rem', right: '0.75rem',
                      background: '#ff6b35', color: '#fff',
                      fontSize: '0.7rem', fontWeight: 'bold',
                      padding: '0.2rem 0.5rem', borderRadius: '50px'
                    }}>
                      {discountPct}% OFF
                    </div>
                  )}
                  <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{p.emoji}</div>
                  <p style={{ fontWeight: 'bold', fontSize: '0.95rem', marginBottom: '0.25rem', color: '#222' }}>{p.name}</p>
                  <p style={{ fontSize: '0.75rem', color: '#bbb', marginBottom: '0.5rem' }}>⏱ {p.deliveryTime}</p>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.4rem', marginBottom: '0.75rem' }}>
                    <span style={{ fontWeight: 'bold', color: '#222' }}>₹{p.price}</span>
                    <span style={{ fontSize: '0.8rem', color: '#bbb', textDecoration: 'line-through' }}>₹{p.originalPrice}</span>
                  </div>
                  {!p.inStock ? (
                    <div style={{ fontSize: '0.8rem', color: '#bbb', textAlign: 'center' }}>Out of stock</div>
                  ) : qty === 0 ? (
                    <button onClick={() => addToCart(p)} style={{
                      width: '100%', padding: '0.5rem',
                      background: '#fff3ee', color: '#ff6b35',
                      border: '1.5px solid #ff6b35', borderRadius: '8px',
                      fontWeight: 'bold', cursor: 'pointer', fontSize: '0.9rem'
                    }}>Add +</button>
                  ) : (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <button onClick={() => removeFromCart(p.id)} style={{
                        width: '32px', height: '32px', borderRadius: '8px',
                        border: '1.5px solid #ff6b35', background: '#fff',
                        color: '#ff6b35', fontWeight: 'bold', cursor: 'pointer', fontSize: '1.1rem'
                      }}>−</button>
                      <span style={{ fontWeight: 'bold', color: '#ff6b35' }}>{qty}</span>
                      <button onClick={() => addToCart(p)} style={{
                        width: '32px', height: '32px', borderRadius: '8px',
                        border: 'none', background: '#ff6b35',
                        color: '#fff', fontWeight: 'bold', cursor: 'pointer', fontSize: '1.1rem'
                      }}>+</button>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '4rem', color: '#bbb' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
              <p>No products found for "{search}"</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
