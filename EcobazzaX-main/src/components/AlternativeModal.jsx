import { useMemo, useState } from 'react'
import { productsById } from '../data/products'
import { formatMoney } from '../utils/money'
import { Modal } from './Modal'
import { Button } from './Button'
import { useApp } from '../hooks/useApp'

export function AlternativeModal() {
  const { state, actions } = useApp()
  const { open, productId, alternativeId, hasAlternative } = state.ui.altModal
  const [closing, setClosing] = useState(false)

  const selected = useMemo(() => productsById[productId] || null, [productId])
  const alternative = useMemo(() => productsById[alternativeId] || null, [alternativeId])

  function requestClose() {
    if (!open || closing) return
    setClosing(true)
    window.setTimeout(() => {
      actions.closeAltModal()
      setClosing(false)
    }, 220)
  }

  function continueAnyway() {
    if (closing) return
    setClosing(true)
    window.setTimeout(() => {
      actions.continueAnywayFromModal()
      setClosing(false)
    }, 220)
  }

  function switchOption() {
    if (closing) return
    setClosing(true)
    window.setTimeout(() => {
      actions.switchToGreenerOption()
      setClosing(false)
    }, 220)
  }

  if (!open || !selected) return null

  const selectedCo2 = Number(selected.carbonEmission) || 0
  const altCo2 = Number(alternative?.carbonEmission) || 0
  const saved = Math.max(0, Math.round((selectedCo2 - altCo2) * 100) / 100)

  return (
    <Modal
      open={open}
      title="Consider a greener choice"
      closing={closing}
      onClose={requestClose}
    >
      <div className="space-y-4">
        <div className="rounded-xl bg-eco-section/35 px-4 py-3 text-sm text-eco-primary">
          <div className="font-semibold">This product has a higher carbon footprint.</div>
          <div className="mt-1 text-xs text-eco-primary/75">
            EcoBazarX can help you swap to a lower-emission alternative before it hits your cart.
          </div>
        </div>

        {!hasAlternative ? (
          <div className="rounded-xl border border-eco-section bg-eco-bg px-4 py-3 text-sm text-eco-primary">
            <div className="font-semibold">No greener alternative available for this item.</div>
            <div className="mt-1 text-xs text-eco-primary/75">
              You can continue, or explore other categories on the Shop page.
            </div>
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-eco-section bg-eco-bg px-4 py-3">
              <div className="text-xs font-semibold text-eco-primary/70">Selected</div>
              <div className="mt-1 text-sm font-semibold text-eco-primary">{selected.name}</div>
              <div className="mt-2 text-xs text-eco-primary/75">
                CO₂: <span className="font-semibold">{selectedCo2} kg</span>
              </div>
              <div className="mt-1 text-xs text-eco-primary/75">
                Price: <span className="font-semibold">{formatMoney(selected.price)}</span>
              </div>
            </div>

            <div className="rounded-xl border border-eco-section bg-eco-section/25 px-4 py-3">
              <div className="text-xs font-semibold text-eco-primary/70">Greener alternative</div>
              <div className="mt-1 text-sm font-semibold text-eco-primary">
                {alternative?.name}
              </div>
              <div className="mt-2 text-xs text-eco-primary/75">
                CO₂: <span className="font-semibold">{altCo2} kg</span>
              </div>
              <div className="mt-1 text-xs text-eco-primary/75">
                Potential saved:{' '}
                <span className="font-semibold text-eco-highlight">{saved} kg CO₂</span>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
          {hasAlternative ? (
            <Button onClick={switchOption} className="lift">
              Switch to Greener Option
            </Button>
          ) : null}
          <Button variant={hasAlternative ? 'subtle' : 'primary'} onClick={continueAnyway}>
            Continue Anyway
          </Button>
        </div>
      </div>
    </Modal>
  )
}

