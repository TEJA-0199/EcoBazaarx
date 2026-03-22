import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { Input } from '../components/Input'
import { apiFetch } from '../utils/apiClient'

export function Signup() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  })

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await apiFetch('/api/auth/signup', {
        method: 'POST',
        body: JSON.stringify(form),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || 'Signup failed')
        setLoading(false)
        return
      }

      console.log('Signup success:', data)

      // Optional: store token later if needed
      // localStorage.setItem('token', data.token)

      navigate('/profile', { replace: true })
    } catch (err) {
      console.error(err)
      setError('Server error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Container>
      <div className="mx-auto w-full max-w-lg rounded-xl bg-eco-bg p-6 shadow-softSm">
        <h1 className="text-2xl font-semibold tracking-tight text-eco-primary">
          Signup
        </h1>
        <p className="mt-1 text-sm text-eco-primary/75">
          Create your EcoBazarX account.
        </p>

        <form className="mt-6 space-y-4" onSubmit={submit}>
          <Input
            label="Name"
            autoComplete="name"
            value={form.name}
            onChange={(e) =>
              setForm((f) => ({ ...f, name: e.target.value }))
            }
          />

          <Input
            label="Email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) =>
              setForm((f) => ({ ...f, email: e.target.value }))
            }
          />

          <Input
            label="Password"
            type="password"
            autoComplete="new-password"
            hint="Minimum 6 characters."
            value={form.password}
            onChange={(e) =>
              setForm((f) => ({ ...f, password: e.target.value }))
            }
          />

          {error && (
            <div className="rounded-xl border border-red-300 bg-red-100 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <Button type="submit" className="lift" disabled={loading}>
              {loading ? 'Creating...' : 'Create account'}
            </Button>

            <Link
              to="/login"
              className="rounded-xl px-3 py-2 text-sm font-semibold text-eco-primary/80 transition-all duration-300 hover:bg-eco-section/35 hover:text-eco-primary"
            >
              Already have an account? Login →
            </Link>
          </div>
        </form>
      </div>
    </Container>
  )
}