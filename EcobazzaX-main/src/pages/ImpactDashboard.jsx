import { Link } from 'react-router-dom'
import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { useApp } from '../hooks/useApp'

function Progress({ label, value, goal, unit }) {
  const pct = goal > 0 ? Math.min(100, Math.round((value / goal) * 100)) : 0
  return (
    <div className="rounded-xl bg-eco-bg p-5 shadow-softSm">
      <div className="flex items-end justify-between gap-3">
        <div>
          <div className="text-xs font-semibold text-eco-primary/70">{label}</div>
          <div className="mt-2 text-2xl font-semibold text-eco-primary">
            {value} {unit}
          </div>
        </div>
        <div className="text-xs font-semibold text-eco-primary/70">{pct}% of goal</div>
      </div>
      <progress className="eco-progress eco-progress--highlight mt-4" value={pct} max={100} />
      <div className="mt-2 text-xs text-eco-primary/70">
        Goal: {goal} {unit}
      </div>
    </div>
  )
}

export function ImpactDashboard() {
  const { state } = useApp()

  const goals = {
    co2: 50,
    plastic: 200,
    trees: 3,
  }

  return (
    <Container>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-eco-primary">Impact Dashboard</h1>
          <p className="mt-1 text-sm text-eco-primary/75">
            Your cart drives real-time sustainability metrics—updated on every change.
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button as={Link} to="/shop" className="lift">
            Keep shopping
          </Button>
          <Button as={Link} to="/cart" variant="subtle">
            Review cart
          </Button>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl bg-eco-bg p-5 shadow-softSm">
          <div className="text-xs font-semibold text-eco-primary/70">CO₂ saved</div>
          <div className="mt-2 text-3xl font-semibold text-eco-primary">{state.impact.co2Saved} kg</div>
          <div className="mt-2 text-sm text-eco-primary/75">
            Relative to conventional alternatives in the same category.
          </div>
        </div>
        <div className="rounded-xl bg-eco-bg p-5 shadow-softSm">
          <div className="text-xs font-semibold text-eco-primary/70">Plastic saved</div>
          <div className="mt-2 text-3xl font-semibold text-eco-primary">{state.impact.plasticSaved}</div>
          <div className="mt-2 text-sm text-eco-primary/75">
            Units prevented (packaging / disposables avoided).
          </div>
        </div>
        <div className="rounded-xl bg-eco-bg p-5 shadow-softSm">
          <div className="text-xs font-semibold text-eco-primary/70">Tree equivalent</div>
          <div className="mt-2 text-3xl font-semibold text-eco-primary">
            {state.impact.treeEquivalent}
          </div>
          <div className="mt-2 text-sm text-eco-primary/75">1 tree absorbs ~21kg CO₂ yearly.</div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Progress label="CO₂ saved progress" value={state.impact.co2Saved} goal={goals.co2} unit="kg" />
        <Progress label="Plastic saved progress" value={state.impact.plasticSaved} goal={goals.plastic} unit="" />
      </div>

      <div className="mt-6 rounded-xl bg-eco-section/20 p-5 shadow-softSm">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-sm font-semibold text-eco-primary">Carbon overview</div>
            <div className="mt-1 text-sm text-eco-primary/75">
              Emissions vs savings from items in your cart.
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="rounded-xl bg-eco-bg px-4 py-2 shadow-softSm">
              <span className="text-eco-primary/70">Emitted:</span>{' '}
              <span className="font-semibold text-eco-primary">{state.impact.co2Emitted} kg</span>
            </div>
            <div className="rounded-xl bg-eco-bg px-4 py-2 shadow-softSm">
              <span className="text-eco-primary/70">Saved:</span>{' '}
              <span className="font-semibold text-eco-highlight">{state.impact.co2Saved} kg</span>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-3">
          <div>
            <div className="mb-2 text-xs font-semibold text-eco-primary/70">Saved</div>
            <progress
              className="eco-progress eco-progress--highlight"
              value={Math.min(100, Math.round((state.impact.co2Saved / goals.co2) * 100))}
              max={100}
            />
          </div>
          <div>
            <div className="mb-2 text-xs font-semibold text-eco-primary/70">Emitted</div>
            <progress
              className="eco-progress eco-progress--hover"
              value={Math.min(100, Math.round((state.impact.co2Emitted / goals.co2) * 100))}
              max={100}
            />
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-xl bg-eco-bg p-5 shadow-softSm">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-sm font-semibold text-eco-primary">Impact timeline</div>
            <div className="mt-1 text-sm text-eco-primary/75">
              Monthly CO₂ and plastic savings from your completed orders.
            </div>
          </div>
          <div className="text-xs text-eco-primary/70">
            Orders tracked: {state.history.orders.length}
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {state.history.orders.length === 0 ? (
            <div className="rounded-xl border border-eco-section bg-eco-section/20 px-4 py-3 text-xs text-eco-primary/80">
              Place your first order to start building your impact timeline.
            </div>
          ) : (
            state.history.orders
              .slice()
              .reverse()
              .slice(0, 6)
              .map((order) => {
                const date = new Date(order.createdAt)
                const label = date.toLocaleDateString(undefined, {
                  month: 'short',
                  day: 'numeric',
                })
                const ecoTag = order.eco ? 'Eco order' : 'Mixed impact'
                return (
                  <div
                    key={order.id}
                    className="flex flex-col gap-2 rounded-xl bg-eco-section/15 px-4 py-3 text-xs text-eco-primary"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="font-semibold text-eco-primary">{label}</div>
                      <div className="rounded-xl bg-eco-bg px-2 py-1 text-[11px] font-semibold">
                        {ecoTag}
                      </div>
                    </div>
                    <div className="grid gap-2 sm:grid-cols-3">
                      <div>
                        <div className="text-[11px] text-eco-primary/70">CO₂ saved</div>
                        <div className="text-sm font-semibold text-eco-primary">
                          {order.co2Saved} kg
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-eco-primary/70">Plastic saved</div>
                        <div className="text-sm font-semibold text-eco-primary">
                          {order.plasticSaved}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-eco-primary/70">Tree equivalent</div>
                        <div className="text-sm font-semibold text-eco-primary">
                          {Math.round((order.co2Saved / 21) * 100) / 100}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })
          )}
        </div>
      </div>
    </Container>
  )
}

