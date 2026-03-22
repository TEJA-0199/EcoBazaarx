import { useEffect, useState } from 'react'
import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { apiFetch } from '../utils/apiClient'
import { useApp } from '../hooks/useApp'

export function AdminUsers() {
  const { actions } = useApp()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function load() {
    setLoading(true)
    try {
      const res = await apiFetch('/api/admin/users')
      const data = await res.json()
      console.log('ADMIN USERS list', data)
      if (!res.ok) throw new Error(data.message || 'Failed to load users.')
      setUsers(data.users || [])
      setError('')
    } catch (err) {
      console.error('ADMIN USERS load error', err)
      setError(err.message)
      actions.toast?.('Failed to load users.', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function updateRole(id, role) {
    try {
      const res = await apiFetch(`/api/admin/users/${id}/role`, {
        method: 'PUT',
        body: JSON.stringify({ role }),
      })
      const data = await res.json()
      console.log('ADMIN USERS role update', data)
      if (!res.ok) throw new Error(data.message || 'Role update failed.')
      actions.toast?.('Role updated.', 'success')
      load()
    } catch (err) {
      console.error('ADMIN USERS role update error', err)
      setError(err.message)
      actions.toast?.(err.message, 'error')
    }
  }

  return (
    <Container>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-eco-primary">Users</h1>
          <p className="mt-1 text-sm text-eco-primary/75">
            Review accounts and adjust roles between standard users and admins.
          </p>
        </div>

        <section className="rounded-xl bg-eco-bg p-5 shadow-softSm">
          {error && (
            <div className="mb-3 rounded-xl border border-eco-section bg-eco-section/20 px-4 py-3 text-sm text-eco-primary">
              {error}
            </div>
          )}
          {loading ? (
            <div className="text-sm text-eco-primary/75">Loading users…</div>
          ) : (
            <div className="space-y-2">
              {users.map((u) => (
                <div
                  key={u.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-eco-section bg-eco-section/10 px-4 py-3 text-sm text-eco-primary"
                >
                  <div className="min-w-0">
                    <div className="font-semibold">{u.name}</div>
                    <div className="mt-0.5 text-xs text-eco-primary/70">{u.email}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-xl bg-eco-bg px-3 py-1 text-xs font-semibold text-eco-primary shadow-softSm">
                      {u.role === 'admin' ? 'Admin' : 'User'}
                    </span>
                    {u.role !== 'admin' ? (
                      <Button variant="subtle" onClick={() => updateRole(u.id, 'admin')}>
                        Promote to admin
                      </Button>
                    ) : (
                      <Button variant="subtle" onClick={() => updateRole(u.id, 'user')}>
                        Set to user
                      </Button>
                    )}
                  </div>
                </div>
              ))}
              {!users.length && (
                <div className="text-xs text-eco-primary/70">No users found.</div>
              )}
            </div>
          )}
        </section>
      </div>
    </Container>
  )
}

