import Link from 'next/link'

const features = [
  { emoji: "⚡", title: "10-min delivery", desc: "Groceries at your door in minutes" },
  { emoji: "👗", title: "Fashion in 2 hrs", desc: "Trending styles delivered fast" },
  { emoji: "💸", title: "Best prices", desc: "Cheaper than anywhere else" },
  { emoji: "🎁", title: "Free delivery", desc: "On all orders above ₹500" },
]

const categories = [
  { emoji: "🥦", label: "Vegetables", bg: "#e8f5e9" },
  { emoji: "🥛", label: "Dairy", bg: "#e3f2fd" },
  { emoji: "🍞", label: "Bakery", bg: "#fff8e1" },
  { emoji: "🍎", label: "Fruits", bg: "#fce4ec" },
  { emoji: "👕", label: "Tops", bg: "#f3e5f5" },
  { emoji: "👖", label: "Bottoms", bg: "#e8eaf6" },
  { emoji: "👟", label: "Footwear", bg: "#e0f7fa" },
  { emoji: "👜", label: "Accessories", bg: "#fff3e0" },
]

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', background: '#f7f5f2', fontFamily: 'sans-serif' }}>

      {/* Nav */}
      <div style={{
        background: '#fff',
        borderBottom: '1px solid #eee',
        padding: '1rem 2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky', top: 0, zIndex: 100
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '1.5rem' }}>⚡</span>
          <span style={{ fontWeight: 'bold', fontSize: '1.3rem', color: '#ff6b35' }}>Quickr</span>
          <span style={{
            background: '#fff3ee', color: '#ff6b35',
            fontSize: '0.7rem', fontWeight: 'bold',
            padding: '0.15rem 0.5rem', borderRadius: '50px',
            border: '1px solid #ff6b35'
          }}>BETA</span>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Link href="/shop" style={{ color: '#555', textDecoration: 'none', fontSize: '0.95rem' }}>Shop</Link>
          <Link href="/cart" style={{
            background: '#ff6b35', color: '#fff',
            padding: '0.5rem 1.25rem', borderRadius: '50px',
            textDecoration: 'none', fontWeight: 'bold', fontSize: '0.9rem'
          }}>🛒 Cart</Link>
        </div>
      </div>

      {/* Hero */}
      <div style={{
        background: '#fff',
        padding: '5rem 2rem',
        textAlign: 'center',
        borderBottom: '1px solid #eee'
      }}>
        <div style={{
          display: 'inline-block',
          background: '#fff3ee', color: '#ff6b35',
          fontSize: '0.85rem', fontWeight: 'bold',
          padding: '0.35rem 1rem', borderRadius: '50px',
          border: '1px solid #ff6b35', marginBottom: '1.5rem'
        }}>
          🚀 Bangalore's fastest delivery app
        </div>
        <h1 style={{
          fontSize: '3.5rem', fontWeight: 'bold',
          color: '#222', marginBottom: '1rem', lineHeight: 1.2
        }}>
          Groceries & Fashion,<br />
          <span style={{ color: '#ff6b35' }}>delivered fast.</span>
        </h1>
        <p style={{
          fontSize: '1.2rem', color: '#777',
          maxWidth: '500px', margin: '0 auto 2rem', lineHeight: 1.7
        }}>
          Get your daily essentials and trending styles delivered to your door — at prices that won't hurt your wallet.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/shop" style={{
            background: '#ff6b35', color: '#fff',
            padding: '0.85rem 2rem', borderRadius: '50px',
            textDecoration: 'none', fontWeight: 'bold', fontSize: '1.05rem'
          }}>
            Start Shopping →
          </Link>
          <Link href="/shop?category=Groceries" style={{
            background: '#fff', color: '#ff6b35',
            padding: '0.85rem 2rem', borderRadius: '50px',
            textDecoration: 'none', fontWeight: 'bold', fontSize: '1.05rem',
            border: '2px solid #ff6b35'
          }}>
            Order Groceries
          </Link>
        </div>

        <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', marginTop: '3rem', flexWrap: 'wrap' }}>
          {["⚡ 10-min delivery", "💸 Up to 60% off", "🎁 Free delivery above ₹500"].map((t, i) => (
            <span key={i} style={{ color: '#999', fontSize: '0.9rem' }}>{t}</span>
          ))}
        </div>
      </div>

      {/* Features */}
      <div style={{ maxWidth: '900px', margin: '4rem auto', padding: '0 1.5rem' }}>
        <h2 style={{ textAlign: 'center', fontSize: '1.75rem', fontWeight: 'bold', color: '#222', marginBottom: '2rem' }}>
          Why choose Quickr?
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '1rem' }}>
          {features.map((f, i) => (
            <div key={i} style={{
              background: '#fff', borderRadius: '16px',
              padding: '1.5rem', border: '1px solid #eee',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{f.emoji}</div>
              <p style={{ fontWeight: 'bold', color: '#222', marginBottom: '0.4rem' }}>{f.title}</p>
              <p style={{ color: '#999', fontSize: '0.85rem' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div style={{ maxWidth: '900px', margin: '0 auto 4rem', padding: '0 1.5rem' }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#222', marginBottom: '1.5rem' }}>
          Shop by category
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '1rem' }}>
          {categories.map((c, i) => (
            <Link key={i} href="/shop" style={{ textDecoration: 'none' }}>
              <div style={{
                background: c.bg, borderRadius: '16px',
                padding: '1.25rem', textAlign: 'center',
                cursor: 'pointer', transition: 'transform 0.2s'
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{c.emoji}</div>
                <p style={{ fontWeight: 'bold', color: '#333', fontSize: '0.9rem' }}>{c.label}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{
        background: '#ff6b35', padding: '4rem 2rem',
        textAlign: 'center', color: '#fff'
      }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem' }}>
          Ready to order?
        </h2>
        <p style={{ fontSize: '1.1rem', marginBottom: '2rem', opacity: 0.9 }}>
          Thousands of products. Unbeatable prices. Right at your doorstep.
        </p>
        <Link href="/shop" style={{
          background: '#fff', color: '#ff6b35',
          padding: '0.85rem 2rem', borderRadius: '50px',
          textDecoration: 'none', fontWeight: 'bold', fontSize: '1.05rem'
        }}>
          Shop Now →
        </Link>
      </div>

      <div style={{ textAlign: 'center', padding: '1.5rem', color: '#bbb', fontSize: '0.8rem' }}>
        © 2025 Quickr · Built with Next.js
      </div>
    </div>
  )
}
