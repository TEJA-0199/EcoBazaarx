import { useEffect, useState } from 'react'
import { Container } from '../components/Container'
import { apiFetch } from '../utils/apiClient'
import { useApp } from '../hooks/useApp'

export function AdminAnalytics() {
  const { actions } = useApp()
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    async function load() {
      setLoading(true)
      try {
        const res = await apiFetch('/api/admin/analytics')
        const data = await res.json()
        console.log('ADMIN ANALYTICS', data)
        if (!res.ok) throw new Error(data.message || 'Failed to load analytics.')
        if (!cancelled) {
          setAnalytics(data.analytics || null)
          setError('')
        }
      } catch (err) {
        console.error('ADMIN ANALYTICS load error', err)
        if (!cancelled) {
          setError(err.message)
          actions.toast?.('Failed to load analytics.', 'error')
        }
      } finally {
        if (!cancelled) setLoading(false)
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
            Sustainability Analytics
          </h1>
          <p className="mt-1 text-sm text-eco-primary/75">
            High-level view of EcoBazarX&apos;s environmental performance.
          </p>
        </div>

        <section className="rounded-xl bg-eco-bg p-5 shadow-softSm">
          {error && (
            <div className="mb-3 rounded-xl border border-eco-section bg-eco-section/20 px-4 py-3 text-sm text-eco-primary">
              {error}
            </div>
          )}
          {loading ? (
            <div className="text-sm text-eco-primary/75">Loading analytics…</div>
          ) : !analytics ? (
            <div className="text-sm text-eco-primary/75">
              No analytics data available yet. Place some orders to see impact.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-4">
              <div className="rounded-xl bg-eco-section/15 p-4 shadow-softSm">
                <div className="text-xs font-semibold text-eco-primary/70">Total Orders</div>
                <div className="mt-2 text-2xl font-semibold text-eco-primary">
                  {analytics.totalOrders}
                </div>
              </div>
              <div className="rounded-xl bg-eco-section/15 p-4 shadow-softSm">
                <div className="text-xs font-semibold text-eco-primary/70">Carbon Emitted</div>
                <div className="mt-2 text-2xl font-semibold text-eco-primary">
                  {analytics.totalCarbonEmitted} kg
                </div>
              </div>
              <div className="rounded-xl bg-eco-section/15 p-4 shadow-softSm">
                <div className="text-xs font-semibold text-eco-primary/70">Carbon Saved</div>
                <div className="mt-2 text-2xl font-semibold text-eco-primary">
                  {analytics.totalCarbonSaved} kg
                </div>
              </div>
              <div className="rounded-xl bg-eco-section/15 p-4 shadow-softSm">
                <div className="text-xs font-semibold text-eco-primary/70">
                  Sustainability Score
                </div>
                <div className="mt-2 text-2xl font-semibold text-eco-primary">
                  {analytics.averageEcoScore.toFixed(2)}
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </Container>
  )
}

