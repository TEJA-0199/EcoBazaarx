import { useMemo, useState } from 'react'
import { useApp } from '../hooks/useApp'
import { Modal } from './Modal'
import { Button } from './Button'
import { productsById } from '../data/products'

export function AiAdvisorModal() {
  const { state, actions } = useApp()
  const ai = state.ui.aiAdvisor
  const [closing, setClosing] = useState(false)
  const [selected, setSelected] = useState(() => new Set())

  const enriched = useMemo(
    () => {
      const raw = ai.result?.suggestions ?? []
      return raw.map((s) => {
        const from = productsById[s.fromProductId]
        const to = productsById[s.toProductId]
        return {
          ...s,
          fromName: from?.name ?? 'Unknown',
          toName: to?.name ?? 'Unknown',
        }
      })
    },
    [ai.result],
  )

  function close() {
    if (closing) return
    setClosing(true)
    window.setTimeout(() => {
      actions.closeAiModal()
      setClosing(false)
      setSelected(new Set())
    }, 220)
  }

  function toggle(id) {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function apply() {
    if (!ai.result || !enriched.length) {
      close()
      return
    }
    const ids = selected.size ? Array.from(selected) : enriched.map((s) => s.id)
    setClosing(true)
    window.setTimeout(() => {
      actions.applyAiSuggestions(ids)
      setClosing(false)
      setSelected(new Set())
    }, 220)
  }

  const hasSuggestions = enriched.length > 0

  return (
    <Modal
      open={ai.open}
      title="AI Sustainability Advisor"
      closing={closing}
      onClose={close}
    >
      {ai.loading ? (
        <div className="space-y-4">
          <div className="h-3 w-32 animate-pulse rounded-full bg-eco-section/40" />
          <div className="space-y-2">
            <div className="h-10 animate-pulse rounded-xl bg-eco-section/30" />
            <div className="h-10 animate-pulse rounded-xl bg-eco-section/30" />
          </div>
          <div className="h-9 w-40 animate-pulse rounded-xl bg-eco-section/40" />
        </div>
      ) : !hasSuggestions ? (
        <div className="space-y-3">
          {ai.error ? (
            <div className="rounded-xl border border-eco-section bg-eco-section/20 px-4 py-3 text-sm text-eco-primary">
              AI advisor could not analyze your cart right now.
            </div>
          ) : (
            <div className="rounded-xl border border-eco-section bg-eco-section/20 px-4 py-3 text-sm text-eco-primary">
              Your cart is already aligned with EcoBazarX recommendations. No optimizations found.
            </div>
          )}
          <div className="flex justify-end">
            <Button variant="subtle" onClick={close}>
              Close
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="rounded-xl bg-eco-section/20 px-4 py-3 text-sm text-eco-primary">
            <div className="text-xs font-semibold text-eco-primary/70">
              Structured recommendations
            </div>
            <div className="mt-1 text-xs text-eco-primary/75">
              The advisor analyzed your cart using product EcoScores and carbonEmission values to
              suggest structured swaps only.
            </div>
            <div className="mt-2 text-xs font-semibold text-eco-primary">
              Total potential CO₂ reduction: {ai.result.totalReduction} kg
            </div>
          </div>

          <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
            {enriched.map((s) => (
              <label
                key={s.id}
                className="flex cursor-pointer items-start gap-3 rounded-xl border border-eco-section bg-eco-bg px-4 py-3 text-xs text-eco-primary shadow-softSm"
              >
                <input
                  type="checkbox"
                  className="mt-1 h-4 w-4 rounded border-eco-section text-eco-primary focus-ring"
                  checked={selected.size ? selected.has(s.id) : true}
                  onChange={() => toggle(s.id)}
                />
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-eco-primary/70">
                    Swap suggestion ({s.rule})
                  </div>
                  <div className="mt-1 text-sm font-semibold text-eco-primary">
                    {s.fromName} → {s.toName}
                  </div>
                  <div className="mt-1 text-[11px] text-eco-primary/75">
                    Quantity: {s.quantity} • Estimated CO₂ reduction: {s.co2Reduction} kg
                  </div>
                </div>
              </label>
            ))}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
            <Button variant="subtle" onClick={close}>
              Dismiss
            </Button>
            <Button onClick={apply} className="lift">
              Apply selected swaps
            </Button>
          </div>
        </div>
      )}
    </Modal>
  )
}

