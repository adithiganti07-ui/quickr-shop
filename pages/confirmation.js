import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useCart } from './_app'

export default function Confirmation() {
  const { clearCart } = useCart()
  const [orderId] = useState(() => Math.floor(Math.random() * 900000) + 100000)
  const [dots, setDots] = useState(1)

  useEffect(() => {
    clearCart()
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(d => d === 3 ? 1 : d + 1)
    }, 500)
    return () => clearInterval(interval)
  }, [])

  const steps = [
    { emoji: "✅", label: "Order placed", done: true },
    { emoji: "📦", label: "Packing your order", done: true },
    { emoji: "🛵", label: "Out for delivery", done: false },
    { emoji: "🏠", label: "Delivered", done: false },
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#f7f5f2', fontFamily: 'sans-serif' }}>

      {/* Nav */}
      <div style={{
        background: '#fff', borderBottom: '1px solid #eee',
        padding: '1rem 2rem', display: 'flex', alignItems: 'center', gap: '0.5rem'
      }}>
        <span style={{ fontSize: '1.5rem' }}>⚡</span>
        <span style={{ fontWeight: 'bold', fontSize: '1.3rem', color: '#ff6b35' }}>Quickr</span>
      </div>

      <div style={{ maxWidth: '600px', margin: '4rem auto', padding: '0 1.5rem', textAlign: 'center' }}>

        {/* Success */}
        <div style={{
          background: '#fff', borderRadius: '20px',
          padding: '3rem 2rem', border: '1px solid #eee',
          marginBottom: '1.5rem'
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#222', marginBottom: '0.5rem' }}>
            Order Placed!
          </h1>
          <p style={{ color: '#777', marginBottom: '1.5rem', fontSize: '1rem' }}>
            Your order has been confirmed and is being prepared.
          </p>
          <div style={{
            background: '#fff3ee', borderRadius: '12px',
            padding: '1rem', display: 'inline-block'
          }}>
            <p style={{ fontSize: '0.85rem', color: '#999', marginBottom: '0.25rem' }}>Order ID</p>
            <p style={{ fontWeight: 'bold', color: '#ff6b35', fontSize: '1.2rem' }}>#QKR{orderId}</p>
          </div>
        </div>

        {/* Tracking */}
        <div style={{
          background: '#fff', borderRadius: '20px',
          padding: '2rem', border: '1px solid #eee',
          marginBottom: '1.5rem', textAlign: 'left'
        }}>
          <p style={{ fontWeight: 'bold', fontSize: '1rem', color: '#222', marginBottom: '1.5rem' }}>
            Live Tracking {'.'.repeat(dots)}
          </p>

          {steps.map((step, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: i < steps.length - 1 ? '1rem' : 0 }}>
              <div style={{
                width: '40px', height: '40px', borderRadius: '50%',
                background: step.done ? '#fff3ee' : '#f5f5f5',
                border: step.done ? '2px solid #ff6b35' : '2px solid #eee',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.1rem', flexShrink: 0
              }}>
                {step.emoji}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{
                  fontWeight: step.done ? 'bold' : 'normal',
                  color: step.done ? '#222' : '#bbb',
                  fontSize: '0.95rem'
                }}>{step.label}</p>
              </div>
              {step.done && (
                <span style={{ color: '#22a355', fontSize: '0.85rem', fontWeight: 'bold' }}>✓</span>
              )}
            </div>
          ))}

          <div style={{
            background: '#f0fdf4', borderRadius: '10px',
            padding: '0.75rem 1rem', marginTop: '1.5rem',
            display: 'flex', alignItems: 'center', gap: '0.5rem'
          }}>
            <span>⏱</span>
            <p style={{ fontSize: '0.9rem', color: '#22a355', fontWeight: 'bold' }}>
              Estimated delivery: 10-15 minutes
            </p>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link href="/shop" style={{
            background: '#ff6b35', color: '#fff',
            padding: '0.75rem 1.75rem', borderRadius: '50px',
            textDecoration: 'none', fontWeight: 'bold', fontSize: '0.95rem'
          }}>
            Shop More
          </Link>
          <Link href="/" style={{
            background: '#fff', color: '#ff6b35',
            padding: '0.75rem 1.75rem', borderRadius: '50px',
            textDecoration: 'none', fontWeight: 'bold', fontSize: '0.95rem',
            border: '2px solid #ff6b35'
          }}>
            Go Home
          </Link>
        </div>
      </div>
    </div>
  )
}
