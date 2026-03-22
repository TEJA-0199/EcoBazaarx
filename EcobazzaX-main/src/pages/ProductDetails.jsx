import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Container } from '../components/Container'
import { EcoBadge } from '../components/EcoBadge'
import { Button } from '../components/Button'
import { productsById } from '../data/products'
import { formatMoney } from '../utils/money'
import { useApp } from '../hooks/useApp'

export function ProductDetails() {
  const { productId } = useParams()
  const { actions } = useApp()
  const product = useMemo(() => productsById[Number(productId)] || null, [productId])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 180)
    return () => window.clearTimeout(t)
  }, [productId])

  if (!product) {
    return (
      <Container>
        <div className="rounded-xl border border-eco-section bg-eco-section/20 px-5 py-4 text-sm text-eco-primary">
          Product not found.{' '}
          <Link to="/shop" className="font-semibold underline underline-offset-4">
            Back to Shop
          </Link>
        </div>
      </Container>
    )
  }

  return (
    <Container>
      <div className="mb-5">
        <Link
          to="/shop"
          className="rounded-xl px-3 py-2 text-sm font-semibold text-eco-primary/80 transition-all duration-300 hover:bg-eco-section/35 hover:text-eco-primary"
        >
          ← Back to Shop
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="overflow-hidden rounded-xl bg-eco-section/25 shadow-softSm">
          {ready ? (
            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          ) : (
            <div className="aspect-[4/3] w-full animate-pulse bg-eco-section/35" />
          )}
        </div>

        <div className="rounded-xl bg-eco-bg p-6 shadow-softSm">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-eco-primary">
                {product.name}
              </h1>
              <div className="mt-1 text-sm text-eco-primary/70">{product.category}</div>
            </div>
            <EcoBadge ecoScore={product.ecoScore} />
          </div>

          <div className="mt-4 text-sm leading-relaxed text-eco-primary/80">
            {product.description}
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-eco-section/20 px-4 py-3">
              <div className="text-xs font-semibold text-eco-primary/70">Carbon emission</div>
              <div className="mt-1 text-base font-semibold text-eco-primary">
                {product.carbonEmission} kg CO₂
              </div>
            </div>
            <div className="rounded-xl bg-eco-section/20 px-4 py-3">
              <div className="text-xs font-semibold text-eco-primary/70">Carbon saved</div>
              <div className="mt-1 text-base font-semibold text-eco-primary">
                {product.carbonSaved} kg
              </div>
            </div>
            <div className="rounded-xl bg-eco-section/20 px-4 py-3">
              <div className="text-xs font-semibold text-eco-primary/70">Plastic saved</div>
              <div className="mt-1 text-base font-semibold text-eco-primary">
                {product.plasticSaved}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-2xl font-semibold text-eco-primary">{formatMoney(product.price)}</div>
            <Button onClick={() => actions.addToCart(product.id)} className="lift">
              Add to Cart
            </Button>
          </div>

          <div className="mt-4 text-xs text-eco-primary/70">
            Tip: High-emission items trigger a greener-swap suggestion before they enter your cart.
          </div>
        </div>
      </div>
    </Container>
  )
}

