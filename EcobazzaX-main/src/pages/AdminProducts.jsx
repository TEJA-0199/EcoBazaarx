import { useEffect, useState } from 'react'
import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { Input } from '../components/Input'
import { apiFetch } from '../utils/apiClient'
import { useApp } from '../hooks/useApp'

export function AdminProducts() {
  const { actions } = useApp()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    id: null,
    name: '',
    category: '',
    price: '',
    eco_score: 'C',
    carbon_emission: '',
    description: '',
  })

  async function load() {
    setLoading(true)
    try {
      const res = await apiFetch('/api/admin/products')
      const data = await res.json()
      console.log('ADMIN PRODUCTS list', data)
      if (!res.ok) throw new Error(data.message || 'Failed to load products.')
      setProducts(data.products || [])
      setError('')
    } catch (err) {
      console.error('ADMIN PRODUCTS load error', err)
      setError(err.message)
      actions.toast?.('Failed to load products.', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  function startEdit(p) {
    setForm({
      id: p.id,
      name: p.name,
      category: p.category,
      price: String(p.price),
      eco_score: p.eco_score,
      carbon_emission: String(p.carbon_emission),
      description: p.description || '',
    })
  }

  function resetForm() {
    setForm({
      id: null,
      name: '',
      category: '',
      price: '',
      eco_score: 'C',
      carbon_emission: '',
      description: '',
    })
  }

  async function submit(e) {
    e.preventDefault()
    setError('')
    const payload = {
      name: form.name,
      category: form.category,
      price: Number(form.price),
      eco_score: form.eco_score,
      carbon_emission: Number(form.carbon_emission || 0),
      description: form.description,
    }

    try {
      const method = form.id ? 'PUT' : 'POST'
      const path = form.id ? `/api/admin/products/${form.id}` : '/api/admin/products'
      const res = await apiFetch(path, {
        method,
        body: JSON.stringify(payload),
      })
      const data = await res.json()
      console.log('ADMIN PRODUCTS save', data)
      if (!res.ok) throw new Error(data.message || 'Save failed.')
      actions.toast?.(form.id ? 'Product updated.' : 'Product created.', 'success')
      resetForm()
      load()
    } catch (err) {
      console.error('ADMIN PRODUCTS save error', err)
      setError(err.message)
      actions.toast?.(err.message, 'error')
    }
  }

  async function remove(id) {
    if (!window.confirm('Delete this product?')) return
    try {
      const res = await apiFetch(`/api/admin/products/${id}`, { method: 'DELETE' })
      const data = await res.json()
      console.log('ADMIN PRODUCTS delete', data)
      if (!res.ok) throw new Error(data.message || 'Delete failed.')
      actions.toast?.('Product deleted.', 'success')
      load()
    } catch (err) {
      console.error('ADMIN PRODUCTS delete error', err)
      setError(err.message)
      actions.toast?.(err.message, 'error')
    }
  }

  return (
    <Container>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-eco-primary">
            Manage Products
          </h1>
          <p className="mt-1 text-sm text-eco-primary/75">
            Create, edit, and remove products from the EcoBazarX catalog.
          </p>
        </div>

        <section className="rounded-xl bg-eco-bg p-5 shadow-softSm">
          <form className="space-y-3" onSubmit={submit}>
            <div className="grid gap-3 md:grid-cols-2">
              <Input
                label="Name"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              />
              <Input
                label="Category"
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
              />
              <Input
                label="Price"
                inputMode="decimal"
                value={form.price}
                onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
              />
              <label className="block">
                <div className="mb-1 text-sm font-medium text-eco-primary">Eco score</div>
                <select
                  className="w-full rounded-xl border border-eco-section bg-eco-bg/70 px-3 py-2 text-sm text-eco-primary shadow-softSm transition-all duration-300 focus-ring"
                  value={form.eco_score}
                  onChange={(e) => setForm((f) => ({ ...f, eco_score: e.target.value }))}
                >
                  {['A', 'B', 'C', 'D', 'E'].map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
              <Input
                label="Carbon emission (kg)"
                inputMode="decimal"
                value={form.carbon_emission}
                onChange={(e) => setForm((f) => ({ ...f, carbon_emission: e.target.value }))}
              />
              <Input
                label="Description"
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              />
            </div>

            {error && (
              <div className="rounded-xl border border-eco-section bg-eco-section/20 px-4 py-3 text-sm text-eco-primary">
                {error}
              </div>
            )}

            <div className="flex gap-2">
              <Button type="submit" className="lift">
                {form.id ? 'Update product' : 'Add product'}
              </Button>
              {form.id && (
                <Button type="button" variant="subtle" onClick={resetForm}>
                  Cancel edit
                </Button>
              )}
            </div>
          </form>
        </section>

        <section className="rounded-xl bg-eco-bg p-5 shadow-softSm">
          <div className="flex items-center justify-between gap-2">
            <div className="text-sm font-semibold text-eco-primary">Products</div>
            <div className="text-xs text-eco-primary/70">{products.length} items</div>
          </div>
          {loading ? (
            <div className="mt-4 text-sm text-eco-primary/75">Loading products…</div>
          ) : (
            <div className="mt-4 space-y-2">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-eco-section bg-eco-section/10 px-4 py-3 text-sm text-eco-primary"
                >
                  <div className="min-w-0">
                    <div className="font-semibold">{p.name}</div>
                    <div className="mt-0.5 text-xs text-eco-primary/70">
                      {p.category} • {p.eco_score} • {p.carbon_emission} kg CO₂
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="subtle" onClick={() => startEdit(p)}>
                      Edit
                    </Button>
                    <Button variant="danger" onClick={() => remove(p.id)}>
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
              {!products.length && (
                <div className="mt-2 text-xs text-eco-primary/70">No products found.</div>
              )}
            </div>
          )}
        </section>
      </div>
    </Container>
  )
}

