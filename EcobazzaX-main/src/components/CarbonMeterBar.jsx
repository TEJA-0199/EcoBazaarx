import { useMemo } from 'react'
import { useApp } from '../hooks/useApp'
import { formatMoney } from '../utils/money'

function getZone(co2Emitted, budget) {
  if (budget && budget > 0) {
    const ratio = co2Emitted / budget
    if (ratio <= 0.4) return 'green'
    if (ratio <= 0.9) return 'yellow'
    return 'red'
  }
  if (co2Emitted <= 8) return 'green'
  if (co2Emitted <= 20) return 'yellow'
  return 'red'
}

export function CarbonMeterBar() {
  const { state } = useApp()
  const { co2Emitted, co2Saved } = state.impact
  const budget = state.settings.carbonBudget

  const { zone, label, barPct } = useMemo(() => {
    const zone = getZone(co2Emitted, budget)
    const pct = Math.max(
      0,
      Math.min(
        100,
        budget && budget > 0 ? Math.round((co2Emitted / budget) * 100) : Math.round((co2Emitted / 25) * 100),
      ),
    )
    let label = 'On track'
    if (zone === 'yellow') label = 'Approaching your carbon budget'
    if (zone === 'red') label = 'Above a comfortable carbon range'
    return { zone, label, barPct: pct }
  }, [co2Emitted, budget])

  const barColor =
    zone === 'green' ? 'bg-eco-highlight' : zone === 'yellow' ? 'bg-eco-section' : 'bg-eco-hover'

  return (
    <div className="fixed inset-x-0 bottom-16 z-30 px-3 md:bottom-4">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-2 rounded-xl bg-eco-bg/95 px-4 py-3 shadow-soft backdrop-blur">
        <div className="flex items-center justify-between gap-3 text-xs">
          <div className="flex-1">
            <div className="font-semibold text-eco-primary">Real-time carbon meter</div>
            <div className="mt-0.5 text-[11px] text-eco-primary/75">
              Emitted: {co2Emitted} kg • Saved: {co2Saved} kg
              {budget ? ` • Budget: ${formatMoney(budget).replace('$', '')} kg CO₂` : ''}
            </div>
          </div>
          <div
            className={`hidden rounded-full px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-eco-bg md:inline-flex ${barColor}`}
          >
            {zone === 'green' ? 'Low impact' : zone === 'yellow' ? 'Watch' : 'High impact'}
          </div>
        </div>

        <div className="eco-progress bg-eco-section/30">
          <div
            className={`h-full rounded-full transition-all duration-300 ${barColor}`}
            style={{ width: `${barPct}%` }}
          />
        </div>

        <div className="text-[11px] text-eco-primary/70">{label}</div>
      </div>
    </div>
  )
}

