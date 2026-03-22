import { Link } from 'react-router-dom'
import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { ProductCard } from '../components/ProductCard'
import { products } from '../data/products'
import { useApp } from '../hooks/useApp'

export function Home() {
  const { state, actions } = useApp()
  const featured = products.slice(0, 4)

  return (
    <Container>
      <section className="rounded-xl bg-eco-section/25 p-6 shadow-softSm md:p-10">
        <div className="grid gap-6 md:grid-cols-2 md:items-center">
          <div>
            <div className="text-xs font-semibold tracking-wide text-eco-primary/70">
              Mission-driven commerce
            </div>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-eco-primary md:text-4xl">
              Shop premium essentials, built for a lighter footprint.
            </h1>
            <p className="mt-3 max-w-prose text-sm leading-relaxed text-eco-primary/80">
              EcoBazarX guides smarter choices at the moment you add to cart—spotting high-emission
              items and offering greener swaps with real CO₂ comparisons.
            </p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <Button as={Link} to="/shop" className="lift">
                Explore Shop
              </Button>
              <Button as={Link} to="/impact" variant="subtle">
                View Impact Dashboard
              </Button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-eco-bg px-4 py-4 shadow-softSm">
              <div className="text-xs font-semibold text-eco-primary/70">CO₂ saved</div>
              <div className="mt-2 text-2xl font-semibold text-eco-primary">
                {state.impact.co2Saved} kg
              </div>
              <div className="mt-1 text-xs text-eco-primary/70">Updates with every cart change</div>
            </div>
            <div className="rounded-xl bg-eco-bg px-4 py-4 shadow-softSm">
              <div className="text-xs font-semibold text-eco-primary/70">Plastic saved</div>
              <div className="mt-2 text-2xl font-semibold text-eco-primary">
                {state.impact.plasticSaved}
              </div>
              <div className="mt-1 text-xs text-eco-primary/70">Units prevented</div>
            </div>
            <div className="rounded-xl bg-eco-bg px-4 py-4 shadow-softSm">
              <div className="text-xs font-semibold text-eco-primary/70">Tree equivalent</div>
              <div className="mt-2 text-2xl font-semibold text-eco-primary">
                {state.impact.treeEquivalent}
              </div>
              <div className="mt-1 text-xs text-eco-primary/70">1 tree ≈ 21kg CO₂ / yr</div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-eco-primary">Featured picks</h2>
            <p className="mt-1 text-sm text-eco-primary/75">
              Curated essentials with strong EcoScores.
            </p>
          </div>
          <Link
            to="/shop"
            className="rounded-xl px-3 py-2 text-sm font-semibold text-eco-primary/80 transition-all duration-300 hover:bg-eco-section/35 hover:text-eco-primary"
          >
            Browse all →
          </Link>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-4 sm:grid-cols-2">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={actions.addToCart} />
          ))}
        </div>
      </section>
    </Container>
  )
}

