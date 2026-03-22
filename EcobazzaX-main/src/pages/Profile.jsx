import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { useApp } from '../hooks/useApp'
import { Input } from '../components/Input'
import { apiFetch } from '../utils/apiClient'

export function Profile() {
  const { state, actions } = useApp()
  const navigate = useNavigate()

  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const user = state?.auth?.user

  useEffect(() => {
    let cancelled = false

    async function loadProfile() {
      // ✅ get token from localStorage instead of state
      const session = JSON.parse(localStorage.getItem("ecobazarx_session_v1") || "{}")

      if (!session?.token) {
        setLoading(false)
        return
      }

      try {
        // ✅ try both endpoints safely
        let res = await apiFetch('/api/profile')

        if (res.status === 404) {
          res = await apiFetch('/profile')
        }

        const data = await res.json()
        console.log('PROFILE data', data)

        if (!res.ok) {
          if (res.status === 401 || res.status === 403) {
            navigate('/login', { replace: true })
            return
          }
          if (!cancelled) {
            setError(data?.message || JSON.stringify(data))
          }
        } else if (!cancelled) {
          // ✅ handle both response formats
          setProfile(data.user || data || null)
          setError('')
        }
      } catch (err) {
        console.error('PROFILE load error', err)
        if (!cancelled) {
          setError('Server error while loading profile')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadProfile()

    return () => {
      cancelled = true
    }
  }, [navigate])

  // ✅ also check localStorage here
  const session = JSON.parse(localStorage.getItem("ecobazarx_session_v1") || "{}")

  if (!session?.token) {
    return (
      <Container>
        <div className="rounded-xl bg-eco-bg p-6 shadow-softSm text-sm text-eco-primary">
          User not logged in.{' '}
          <Link to="/login" className="font-semibold underline underline-offset-4">
            Go to login
          </Link>
          .
        </div>
      </Container>
    )
  }

  if (loading) {
    return (
      <Container>
        <div className="rounded-xl bg-eco-bg p-6 shadow-softSm text-sm text-eco-primary">
          Loading profile…
        </div>
      </Container>
    )
  }

  if (error || !profile) {
    return (
      <Container>
        <div className="rounded-xl bg-eco-bg p-6 shadow-softSm text-sm text-eco-primary">
          {error || 'Profile data not available.'}
        </div>
      </Container>
    )
  }

  const ecoPoints = profile.eco_points ?? 0

  function handleLogout() {
    localStorage.removeItem("ecobazarx_session_v1")
    actions.logout()
    navigate('/login', { replace: true })
  }

  return (
    <Container>
  <div className="mx-auto max-w-5xl space-y-6">

    {/* HEADER */}
    <div className="rounded-xl bg-eco-bg p-6 shadow-softSm flex justify-between items-center">
      <div>
      <h1 className="text-2xl font-semibold text-eco-primary">
  Welcome back, {profile.name || user?.name || "User"} 👋
</h1>
        <p className="text-sm text-eco-primary/70">
          Track your sustainability journey
        </p>
      </div>
      <Button
        variant="ghost"
        onClick={handleLogout}
        className="bg-eco-hover text-eco-bg hover:bg-eco-primary"
      >
        Logout
      </Button>
    </div>

    {/* USER INFO */}
    <div className="grid sm:grid-cols-2 gap-4">
      <div className="rounded-xl bg-eco-section/20 p-4">
        <div className="text-xs text-eco-primary/70">Name</div>
        <div className="mt-2 font-semibold text-eco-primary">
          {profile.name ?? user?.name}
        </div>
      </div>

      <div className="rounded-xl bg-eco-section/20 p-4">
        <div className="text-xs text-eco-primary/70">Email</div>
        <div className="mt-2 font-semibold text-eco-primary">
          {profile.email ?? user?.email}
        </div>
      </div>
    </div>

    {/* STATS CARDS */}
    <div className="grid sm:grid-cols-3 gap-4">
      <div className="rounded-xl bg-eco-bg p-5 shadow-softSm">
        <div className="text-xs text-eco-primary/70">Eco Points</div>
        <div className="mt-2 text-xl font-semibold text-eco-primary">
          {profile.eco_points ?? 0}
        </div>
      </div>

      <div className="rounded-xl bg-eco-bg p-5 shadow-softSm">
        <div className="text-xs text-eco-primary/70">CO₂ Saved</div>
        <div className="mt-2 text-xl font-semibold text-eco-primary">
          {profile.total_co2_saved ?? 0} kg
        </div>
      </div>

      <div className="rounded-xl bg-eco-bg p-5 shadow-softSm">
        <div className="text-xs text-eco-primary/70">Plastic Saved</div>
        <div className="mt-2 text-xl font-semibold text-eco-primary">
          {profile.total_plastic_saved ?? 0}
        </div>
      </div>
    </div>

    {/* PROGRESS SECTION */}
    <div className="rounded-xl bg-eco-bg p-6 shadow-softSm">
      <div className="text-sm font-semibold text-eco-primary">
        Carbon Budget Progress
      </div>

      <div className="mt-3 text-xs text-eco-primary/70">
        Monthly limit: {profile.carbon_budget ?? 100} kg
      </div>

      <progress
        className="eco-progress eco-progress--highlight mt-3"
        value={profile.total_co2_saved ?? 0}
        max={profile.carbon_budget ?? 100}
      />

      <div className="mt-2 text-xs text-eco-primary/70">
        Stay within your eco goals 🌱
      </div>
    </div>

    {/* STREAK / BADGES */}
    <div className="rounded-xl bg-eco-bg p-6 shadow-softSm">
      <div className="text-sm font-semibold text-eco-primary">
        Sustainability Streak
      </div>

      <div className="mt-2 text-2xl font-semibold text-eco-primary">
        {profile.sustainability_streak ?? 0} days
      </div>

      <div className="mt-3 flex gap-2 text-xs">
        <span className="bg-eco-section/40 px-3 py-1 rounded-xl">
          🌱 Beginner
        </span>
        <span className="bg-eco-highlight px-3 py-1 rounded-xl text-eco-bg">
          🌿 Growing
        </span>
        <span className="bg-eco-primary px-3 py-1 rounded-xl text-eco-bg">
          🌳 Pro
        </span>
      </div>
    </div>

  </div>
</Container>
  )
}