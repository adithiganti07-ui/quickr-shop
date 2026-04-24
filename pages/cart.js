import Link from 'next/link'
import { useRouter } from 'next/router'
import { useCart } from './_app'

export default function Cart() {
  const { cart, addToCart, removeFromCart, totalItems, totalPrice } = useCart()
  const router = useRouter()

  const discount = Math.round(totalPrice * 0.1)
  const delivery = totalPrice > 500 ? 0 : 29
  const finalPrice = totalPrice - discount + delivery

  const items = Object.values(cart)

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
        <Link href="/shop" style={{ color: '#555', textDecoration: 'none', fontSize: '0.95rem' }}>← Continue Shopping</Link>
      </div>

      <div style={{ maxWidth: '900px', margin: '2rem auto', padding: '0 1.5rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#222', marginBottom: '1.5rem' }}>
          Your Cart 🛒
        </h1>

        {items.length === 0 ? (
          <div style={{
            background: '#fff', borderRadius: '16px',
            padding: '4rem', textAlign: 'center', border: '1px solid #eee'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🛒</div>
            <p style={{ fontSize: '1.1rem', color: '#555', marginBottom: '1.5rem' }}>Your cart is empty!</p>
            <Link href="/shop" style={{
              background: '#ff6b35', color: '#fff',
              padding: '0.75rem 2rem', borderRadius: '50px',
              textDecoration: 'none', fontWeight: 'bold'
            }}>Start Shopping</Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '1.5rem' }}>

            {/* Items */}
            <div>
              {items.map(item => (
                <div key={item.id} style={{
                  background: '#fff', borderRadius: '16px',
                  padding: '1.25rem', border: '1px solid #eee',
                  marginBottom: '1rem',
                  display: 'flex', alignItems: 'center', gap: '1rem'
                }}>
                  <div style={{ fontSize: '2.5rem' }}>{item.emoji}</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 'bold', color: '#222', marginBottom: '0.25rem' }}>{item.name}</p>
                    <p style={{ fontSize: '0.8rem', color: '#bbb' }}>⏱ Delivery in {item.deliveryTime}</p>
                    <p style={{ color: '#ff6b35', fontWeight: 'bold', marginTop: '0.25rem' }}>₹{item.price}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <button onClick={() => removeFromCart(item.id)} style={{
                      width: '32px', height: '32px', borderRadius: '8px',
                      border: '1.5px solid #ff6b35', background: '#fff',
                      color: '#ff6b35', fontWeight: 'bold', cursor: 'pointer', fontSize: '1.1rem'
                    }}>−</button>
                    <span style={{ fontWeight: 'bold', minWidth: '20px', textAlign: 'center' }}>{item.qty}</span>
                    <button onClick={() => addToCart(item)} style={{
                      width: '32px', height: '32px', borderRadius: '8px',
                      border: 'none', background: '#ff6b35',
                      color: '#fff', fontWeight: 'bold', cursor: 'pointer', fontSize: '1.1rem'
                    }}>+</button>
                  </div>
                  <div style={{ fontWeight: 'bold', color: '#222', minWidth: '60px', textAlign: 'right' }}>
                    ₹{item.price * item.qty}
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div style={{
              background: '#fff', borderRadius: '16px',
              padding: '1.5rem', border: '1px solid #eee',
              height: 'fit-content', position: 'sticky', top: '80px'
            }}>
              <p style={{ fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '1.25rem', color: '#222' }}>Order Summary</p>

              <div style={{ fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem 0', color: '#555' }}>
                  <span>Subtotal ({totalItems} items)</span><span>₹{totalPrice}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem 0', color: '#22a355' }}>
                  <span>Discount (10%)</span><span>−₹{discount}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem 0', color: '#555' }}>
                  <span>Delivery</span>
                  <span>{delivery === 0 ? <span style={{ color: '#22a355' }}>FREE</span> : `₹${delivery}`}</span>
                </div>

                {delivery > 0 && (
                  <div style={{
                    background: '#fff3ee', borderRadius: '8px',
                    padding: '0.6rem', fontSize: '0.8rem', color: '#ff6b35',
                    marginTop: '0.5rem'
                  }}>
                    Add ₹{500 - totalPrice} more for free delivery!
                  </div>
                )}

                <div style={{
                  display: 'flex', justifyContent: 'space-between',
                  padding: '0.75rem 0', borderTop: '1px solid #eee',
                  marginTop: '0.75rem', fontWeight: 'bold', fontSize: '1.1rem', color: '#222'
                }}>
                  <span>Total</span><span>₹{finalPrice}</span>
                </div>
              </div>

              <button
                onClick={() => router.push('/confirmation')}
                style={{
                  width: '100%', padding: '0.85rem',
                  background: '#ff6b35', color: '#fff',
                  border: 'none', borderRadius: '10px',
                  fontWeight: 'bold', cursor: 'pointer',
                  fontSize: '1rem', marginTop: '0.75rem'
                }}
              >
                Place Order →
              </button>

              <p style={{ fontSize: '0.75rem', color: '#bbb', textAlign: 'center', marginTop: '0.75rem' }}>
                🔒 Safe & secure checkout
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
