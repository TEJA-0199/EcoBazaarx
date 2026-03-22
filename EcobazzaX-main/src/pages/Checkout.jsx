import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { Input } from '../components/Input'
import { productsById } from '../data/products'
import { useApp } from '../hooks/useApp'
import { formatMoney } from '../utils/money'

export function Checkout() {
  const { state, actions } = useApp()
  const navigate = useNavigate()
  const items = useMemo(
    () =>
      state.cart.items
        .map((i) => ({ ...i, product: productsById[i.productId] }))
        .filter((i) => i.product),
    [state.cart.items],
  )

  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0)

  const [form, setForm] = useState({
    fullName: state.auth.user?.name || '',
    email: state.auth.user?.email || '',
    address: '',
    city: '',
    postalCode: '',
    cardLast4: '',
  })
  const [error, setError] = useState('')
  const [placing, setPlacing] = useState(false)
  const [packagingReturn, setPackagingReturn] = useState(false)

  function update(k, v) {
    setForm((f) => ({ ...f, [k]: v }))
  }

  function validate() {
    if (!items.length) return 'Your cart is empty.'
    if (String(form.fullName).trim().length < 2) return 'Full name is required.'
    if (!/^\S+@\S+\.\S+$/.test(String(form.email).trim())) return 'Valid email is required.'
    if (String(form.address).trim().length < 6) return 'Address is required.'
    if (String(form.city).trim().length < 2) return 'City is required.'
    if (String(form.postalCode).trim().length < 4) return 'Postal code is required.'
    if (!/^\d{4}$/.test(String(form.cardLast4).trim())) return 'Enter last 4 digits of card.'
    return ''
  }

  function placeOrder() {
    if (placing) return
    const msg = validate()
    if (msg) {
      setError(msg)
      actions.toast(msg, 'error')
      return
    }
    setError('')
    setPlacing(true)

    const snapshot = items.map((i) => ({ productId: i.productId, qty: i.qty }))
    const eco = snapshot.every((i) => {
      const p = productsById[i.productId]
      if (!p) return false
      return !(p.ecoScore === 'D' || p.ecoScore === 'E' || (p.carbonEmission || 0) > 5)
    })

    window.setTimeout(() => {
      actions.recordOrder({
        itemsSnapshot: snapshot,
        eco,
        packagingReturned: packagingReturn,
      })
      actions.clearCart()
      actions.toast(
        eco
          ? 'Order placed — marked as eco-friendly in your impact history.'
          : 'Order placed. You can review its impact in your dashboard.',
        'success',
      )
      setPlacing(false)
      navigate('/impact')
    }, 650)
  }

  if (!items.length) {
    return (
      <Container>
        <div className="rounded-xl border border-eco-section bg-eco-section/20 px-5 py-5 text-sm text-eco-primary">
          Your cart is empty.{' '}
          <Link to="/shop" className="font-semibold underline underline-offset-4">
            Return to Shop
          </Link>
          .
        </div>
      </Container>
    )
  }

  return (
    <Container>
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-eco-primary">Checkout</h1>
          <p className="mt-1 text-sm text-eco-primary/75">
            Clean checkout flow with impact-aware totals.
          </p>
        </div>
        <Button as={Link} to="/cart" variant="subtle">
          Edit cart
        </Button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="rounded-xl bg-eco-bg p-5 shadow-softSm">
            <div className="text-sm font-semibold text-eco-primary">Shipping</div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Input
                label="Full name"
                value={form.fullName}
                onChange={(e) => update('fullName', e.target.value)}
              />
              <Input
                label="Email"
                type="email"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
              />
              <div className="sm:col-span-2">
                <Input
                  label="Address"
                  value={form.address}
                  onChange={(e) => update('address', e.target.value)}
                />
              </div>
              <Input label="City" value={form.city} onChange={(e) => update('city', e.target.value)} />
              <Input
                label="Postal code"
                value={form.postalCode}
                onChange={(e) => update('postalCode', e.target.value)}
              />
            </div>
          </div>

          <div className="mt-4 rounded-xl bg-eco-bg p-5 shadow-softSm">
            <div className="text-sm font-semibold text-eco-primary">Payment</div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Input
                label="Card (last 4 digits)"
                inputMode="numeric"
                placeholder="1234"
                value={form.cardLast4}
                onChange={(e) => update('cardLast4', e.target.value.replace(/\D/g, '').slice(0, 4))}
                hint="Demo checkout (no real payment processed)."
              />
              <label className="rounded-xl border border-eco-section bg-eco-section/20 px-4 py-3 text-sm text-eco-primary">
                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    className="mt-1 h-4 w-4 rounded border-eco-section text-eco-primary focus-ring"
                    checked={packagingReturn}
                    onChange={(e) => setPackagingReturn(e.target.checked)}
                  />
                  <div>
                    <div className="text-xs font-semibold text-eco-primary/70">
                      Packaging return incentive
                    </div>
                    <div className="mt-1 text-xs text-eco-primary/75">
                      Opt in to return eligible packaging at collection points. EcoBazarX tracks your
                      returns in the Circular Impact section.
                    </div>
                  </div>
                </div>
              </label>
            </div>

            {error ? (
              <div className="mt-3 rounded-xl border border-eco-section bg-eco-section/20 px-4 py-3 text-sm text-eco-primary">
                {error}
              </div>
            ) : null}
          </div>
        </div>

        <aside className="lg:sticky lg:top-24">
          <div className="rounded-xl bg-eco-bg p-5 shadow-softSm">
            <div className="text-sm font-semibold text-eco-primary">Order summary</div>
            <div className="mt-4 space-y-3">
              {items.map((i) => (
                <div key={i.productId} className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="line-clamp-2 text-sm font-semibold text-eco-primary">
                      {i.product.name}
                    </div>
                    <div className="mt-1 text-xs text-eco-primary/70">Qty {i.qty}</div>
                  </div>
                  <div className="text-sm font-semibold text-eco-primary">
                    {formatMoney(i.product.price * i.qty)}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 border-t border-eco-section/70 pt-4 text-sm">
              <div className="flex items-center justify-between text-eco-primary/80">
                <span>Subtotal</span>
                <span className="font-semibold text-eco-primary">{formatMoney(subtotal)}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-eco-primary/80">
                <span>CO₂ saved</span>
                <span className="font-semibold text-eco-highlight">{state.impact.co2Saved} kg</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-eco-primary/80">
                <span>Plastic saved</span>
                <span className="font-semibold text-eco-highlight">{state.impact.plasticSaved}</span>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2">
              <Button disabled={placing} onClick={placeOrder} className="lift">
                {placing ? 'Placing order…' : 'Place Order'}
              </Button>
              <Button as={Link} to="/impact" variant="subtle">
                Review Impact
              </Button>
            </div>
          </div>
        </aside>
      </div>

      <div className="md:hidden">
        <div className="fixed bottom-[84px] left-0 right-0 z-30 px-4">
          <div className="mx-auto flex max-w-2xl items-center justify-between gap-3 rounded-xl bg-eco-bg px-4 py-3 shadow-soft">
            <div>
              <div className="text-xs font-semibold text-eco-primary/70">Total</div>
              <div className="text-base font-semibold text-eco-primary">{formatMoney(subtotal)}</div>
            </div>
            <Button disabled={placing} onClick={placeOrder} className="lift">
              {placing ? 'Placing…' : 'Place order'}
            </Button>
          </div>
        </div>
      </div>
    </Container>
  )
}

