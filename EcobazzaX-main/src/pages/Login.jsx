import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { Input } from '../components/Input'
import { useApp } from '../hooks/useApp'

export function Login() {
  const { state, actions } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from || '/profile'

  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  if (state.auth.token) {
    return (
      <Container>
        <div className="rounded-xl bg-eco-bg p-6 shadow-softSm">
          <div className="text-sm font-semibold text-eco-primary">You’re already signed in.</div>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Button as={Link} to="/profile" className="lift">
              Go to profile
            </Button>
            <Button as={Link} to="/shop" variant="subtle">
              Continue shopping
            </Button>
          </div>
        </div>
      </Container>
    )
  }

  async function submit(e) {
    e.preventDefault()

    const res = await actions.login(form)

    if (!res.ok) {
      setError(res.error)
      return
    }

    // ✅ SAFE EXTRACTION
    const token = res.token || res.data?.token
    const user = res.user || res.data?.user

    // ✅ STORE SESSION (FIXED)
    localStorage.setItem(
      "ecobazarx_session_v1",
      JSON.stringify({
        token,
        user,
      })
    )

    if (user?.role === 'admin') {
      navigate('/admin', { replace: true })
    } else {
      navigate(from, { replace: true })
    }
  }

  return (
    <Container>
      <div className="mx-auto w-full max-w-lg rounded-xl bg-eco-bg p-6 shadow-softSm">
        <h1 className="text-2xl font-semibold tracking-tight text-eco-primary">Login</h1>
        <p className="mt-1 text-sm text-eco-primary/75">
          Sign in to access checkout and your profile.
        </p>

        <form className="mt-6 space-y-4" onSubmit={submit}>
          <Input
            label="Email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          />
          <Input
            label="Password"
            type="password"
            autoComplete="current-password"
            value={form.password}
            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
          />

          {error ? (
            <div className="rounded-xl border border-eco-section bg-eco-section/20 px-4 py-3 text-sm text-eco-primary">
              {error}
            </div>
          ) : null}

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <Button type="submit" className="lift">
              Sign in
            </Button>
            <Link
              to="/signup"
              className="rounded-xl px-3 py-2 text-sm font-semibold text-eco-primary/80 transition-all duration-300 hover:bg-eco-section/35 hover:text-eco-primary"
            >
              Create an account →
            </Link>
          </div>
        </form>
      </div>
    </Container>
  )
}