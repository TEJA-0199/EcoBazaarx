import { Link, useNavigate } from 'react-router-dom'
import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { EcoBadge } from '../components/EcoBadge'
import { Tooltip } from '../components/Tooltip'
import { productsById } from '../data/products'
import { useApp } from '../hooks/useApp'
import { formatMoney } from '../utils/money'
import { isHighEmissionProduct } from '../utils/productRules'

function LineItem({ item, product, onRemove, onQty }) {
  const high = isHighEmissionProduct(product)
  const badge = high
    ? 'bg-eco-hover text-eco-bg'
    : 'bg-eco-highlight text-eco-bg'

  return (
    <div className="flex gap-4 rounded-xl bg-eco-bg p-4 shadow-softSm">
      <Link to={`/product/${product.id}`} className="h-20 w-24 overflow-hidden rounded-xl bg-eco-section/25">
        <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
      </Link>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              to={`/product/${product.id}`}
              className="line-clamp-2 text-sm font-semibold text-eco-primary transition-colors duration-300 hover:text-eco-hover"
            >
              {product.name}
            </Link>
            <div className="mt-1 text-xs text-eco-primary/70">{product.category}</div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <EcoBadge ecoScore={product.ecoScore} />
            <Tooltip
              content={
                high
                  ? 'High-emission item (EcoScore D/E or > 5kg CO₂). EcoBazarX recommends swapping when possible.'
                  : 'Eco-friendly item (A–C) with lower emissions.'
              }
            >
              <span className={`rounded-xl px-3 py-1 text-xs font-semibold shadow-softSm ${badge}`}>
                {high ? 'High emission' : 'Eco-friendly'}
              </span>
            </Tooltip>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm font-semibold text-eco-primary">{formatMoney(product.price)}</div>

          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-eco-primary/70">Qty</label>
            <select
              className="rounded-xl border border-eco-section bg-eco-bg/70 px-3 py-2 text-sm text-eco-primary shadow-softSm transition-all duration-300 focus-ring"
              value={item.qty}
              onChange={(e) => onQty(product.id, Number(e.target.value))}
            >
              {Array.from({ length: 9 }).map((_, idx) => (
                <option key={idx + 1} value={idx + 1}>
                  {idx + 1}
                </option>
              ))}
            </select>
            <Button variant="ghost" onClick={() => onRemove(product.id)}>
              Remove
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Cart() {
  const { state, actions } = useApp()
  const navigate = useNavigate()

  const items = state.cart.items
    .map((i) => ({ ...i, product: productsById[i.productId] }))
    .filter((i) => i.product)

  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0)
  const greenMode = state.cart.greenestMode

  const canCheckout = Boolean(items.length)

  function goCheckout() {
    navigate('/checkout')
  }

  return (
    <Container>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <div className="flex-1">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-eco-primary">Cart</h1>
              <p className="mt-1 text-sm text-eco-primary/75">
                Your selections update impact stats instantly.
              </p>
            </div>
            {items.length ? (
              <div className="flex flex-col items-end gap-2">
                <label className="inline-flex items-center gap-2 rounded-xl bg-eco-section/25 px-3 py-2 text-xs font-medium text-eco-primary shadow-softSm">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-eco-section text-eco-primary focus-ring"
                    checked={greenMode.enabled}
                    onChange={(e) =>
                      e.target.checked ? actions.enableGreenestCart() : actions.disableGreenestCart()
                    }
                  />
                  <span>Greenest Cart mode</span>
                </label>
                <Button variant="subtle" onClick={actions.clearCart}>
                  Clear cart
                </Button>
              </div>
            ) : null}
          </div>

          {!items.length ? (
            <div className="mt-8 rounded-xl border border-eco-section bg-eco-section/20 px-5 py-5 text-sm text-eco-primary">
              Your cart is empty.{' '}
              <Link to="/shop" className="font-semibold underline underline-offset-4">
                Shop sustainable picks
              </Link>
              .
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {items.map((i) => (
                <LineItem
                  key={i.productId}
                  item={i}
                  product={i.product}
                  onRemove={actions.removeFromCart}
                  onQty={actions.setCartQty}
                />
              ))}
            </div>
          )}
        </div>

        <aside className="lg:sticky lg:top-24 lg:w-[360px]">
          <div className="rounded-xl bg-eco-bg p-5 shadow-softSm">
            <div className="text-sm font-semibold text-eco-primary">Order summary</div>
            <div className="mt-4 space-y-2 text-sm text-eco-primary/80">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-eco-primary">{formatMoney(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Estimated CO₂ saved</span>
                <span className="font-semibold text-eco-highlight">{state.impact.co2Saved} kg</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Plastic saved</span>
                <span className="font-semibold text-eco-highlight">{state.impact.plasticSaved}</span>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2">
              <Button disabled={!canCheckout} onClick={goCheckout} className="lift">
                Proceed to Checkout
              </Button>
              <Button as={Link} to="/impact" variant="subtle">
                View Impact Dashboard
              </Button>
              <Button
                disabled={!canCheckout}
                variant="subtle"
                onClick={actions.runAiAdvisor}
              >
                Optimize with AI
              </Button>
            </div>

            <div className="mt-4 space-y-2 text-xs text-eco-primary/70">
              <p>
                Eco tip: high-emission items are flagged above. Swap when prompted to improve your
                total impact.
              </p>
              {greenMode.enabled ? (
                <p className="rounded-xl bg-eco-section/25 px-3 py-2 text-[11px] font-semibold text-eco-primary">
                  Greenest Cart mode is on — estimated CO₂ reduction this session:{' '}
                  <span className="text-eco-highlight">{greenMode.co2Reduced} kg</span>.
                </p>
              ) : null}
            </div>
          </div>
        </aside>
      </div>

      {items.length ? (
        <div className="md:hidden">
          <div className="fixed bottom-[84px] left-0 right-0 z-30 px-4">
            <div className="mx-auto flex max-w-2xl items-center justify-between gap-3 rounded-xl bg-eco-bg px-4 py-3 shadow-soft">
              <div>
                <div className="text-xs font-semibold text-eco-primary/70">Total</div>
                <div className="text-base font-semibold text-eco-primary">{formatMoney(subtotal)}</div>
              </div>
              <Button onClick={goCheckout} className="lift">
                Checkout
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </Container>
  )
}

