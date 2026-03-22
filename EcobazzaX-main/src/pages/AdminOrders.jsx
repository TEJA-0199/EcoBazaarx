import { useEffect, useState } from 'react'
import { Container } from '../components/Container'
import { apiFetch } from '../utils/apiClient'
import { useApp } from '../hooks/useApp'

export function AdminOrders() {
  const { actions } = useApp()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function load() {
    setLoading(true)
    try {
      const res = await apiFetch('/api/admin/orders')
      const data = await res.json()
      console.log('ADMIN ORDERS list', data)
      if (!res.ok) throw new Error(data.message || 'Failed to load orders.')
      setOrders(data.orders || [])
      setError('')
    } catch (err) {
      console.error('ADMIN ORDERS load error', err)
      setError(err.message)
      actions.toast?.('Failed to load orders.', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  return (
    <Container>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-eco-primary">Orders</h1>
          <p className="mt-1 text-sm text-eco-primary/75">
            View recent orders and their sustainability impact.
          </p>
        </div>

        <section className="rounded-xl bg-eco-bg p-5 shadow-softSm">
          {error && (
            <div className="mb-3 rounded-xl border border-eco-section bg-eco-section/20 px-4 py-3 text-sm text-eco-primary">
              {error}
            </div>
          )}
          {loading ? (
            <div className="text-sm text-eco-primary/75">Loading orders…</div>
          ) : (
            <div className="space-y-2">
              {orders.map((o) => (
                <div
                  key={o.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-eco-section bg-eco-section/10 px-4 py-3 text-sm text-eco-primary"
                >
                  <div className="min-w-0">
                    <div className="font-semibold">
                      Order #{o.id} • {o.user_name}
                    </div>
                    <div className="mt-0.5 text-xs text-eco-primary/70">
                      {o.user_email} • {new Date(o.created_at).toLocaleString()}
                    </div>
                  </div>
                  <div className="text-right text-xs text-eco-primary/75">
                    <div>Amount: {o.total_amount}</div>
                    <div>CO₂ saved: {o.total_co2_saved} kg</div>
                    <div>Plastic saved: {o.total_plastic_saved}</div>
                  </div>
                </div>
              ))}
              {!orders.length && (
                <div className="text-xs text-eco-primary/70">No orders found.</div>
              )}
            </div>
          )}
        </section>
      </div>
    </Container>
  )
}

