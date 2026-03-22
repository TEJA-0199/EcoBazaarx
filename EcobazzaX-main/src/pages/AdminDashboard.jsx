import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { useApp } from '../hooks/useApp'
import { apiFetch } from '../utils/apiClient'

export function AdminDashboard() {
  const { state, actions } = useApp()
  const name = state.auth.user?.name || 'Admin'
  const navigate = useNavigate()
  const [stats, setStats] = useState({
    users: 0,
    products: 0,
    orders: 0,
    carbonSaved: 0,
  })

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const [uRes, pRes, oRes] = await Promise.all([
          apiFetch('/api/admin/users'),
          apiFetch('/api/admin/products'),
          apiFetch('/api/admin/orders'),
        ])
        const [usersData, productsData, ordersData] = await Promise.all([
          uRes.json(),
          pRes.json(),
          oRes.json(),
        ])
        console.log('ADMIN DASHBOARD data', { usersData, productsData, ordersData })
        if (!cancelled) {
          const orders = ordersData.orders || []
          const carbonSaved = orders.reduce(
            (sum, o) => sum + (Number(o.total_co2_saved) || 0),
            0,
          )
          setStats({
            users: usersData.users?.length || 0,
            products: productsData.products?.length || 0,
            orders: orders.length,
            carbonSaved,
          })
        }
      } catch (err) {
        console.error('ADMIN DASHBOARD load error', err)
        actions.toast?.('Failed to load admin stats.', 'error')
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [actions])

  return (
    <Container>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-eco-primary">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-eco-primary/75">
            Welcome back, <span className="font-semibold">{name}</span>. Monitor EcoBazarX health,
            orders, and sustainability performance in one place.
          </p>
        </div>

        <section className="grid gap-4 md:grid-cols-4">
          <div className="rounded-xl bg-eco-bg p-4 shadow-softSm">
            <div className="text-xs font-semibold text-eco-primary/70">Total Users</div>
            <div className="mt-2 text-2xl font-semibold text-eco-primary">{stats.users}</div>
            <div className="mt-1 text-xs text-eco-primary/70">All registered accounts.</div>
          </div>
          <div className="rounded-xl bg-eco-bg p-4 shadow-softSm">
            <div className="text-xs font-semibold text-eco-primary/70">Total Products</div>
            <div className="mt-2 text-2xl font-semibold text-eco-primary">{stats.products}</div>
            <div className="mt-1 text-xs text-eco-primary/70">Active catalog items.</div>
          </div>
          <div className="rounded-xl bg-eco-bg p-4 shadow-softSm">
            <div className="text-xs font-semibold text-eco-primary/70">Total Orders</div>
            <div className="mt-2 text-2xl font-semibold text-eco-primary">{stats.orders}</div>
            <div className="mt-1 text-xs text-eco-primary/70">All-time orders.</div>
          </div>
          <div className="rounded-xl bg-eco-bg p-4 shadow-softSm">
            <div className="text-xs font-semibold text-eco-primary/70">Carbon Saved</div>
            <div className="mt-2 text-2xl font-semibold text-eco-primary">
              {stats.carbonSaved} kg
            </div>
            <div className="mt-1 text-xs text-eco-primary/70">Aggregated from orders.</div>
          </div>
        </section>

        <section className="rounded-xl bg-eco-section/20 p-5 shadow-softSm">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-sm font-semibold text-eco-primary">Quick actions</div>
              <div className="mt-1 text-sm text-eco-primary/75">
                Manage catalog, review orders, and inspect user metrics.
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="primary" className="lift" onClick={() => navigate('/admin/products')}>
                Add Product
              </Button>
              <Button variant="subtle" onClick={() => navigate('/admin/products')}>
                Manage Products
              </Button>
              <Button variant="subtle" onClick={() => navigate('/admin/orders')}>
                View Orders
              </Button>
            </div>
          </div>
        </section>
      </div>
    </Container>
  )
}


