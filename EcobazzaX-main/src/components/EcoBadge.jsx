import { ecoScoreTone } from '../utils/productRules'
import { Tooltip } from './Tooltip'

const ECO_TOOLTIP =
  'EcoScore summarizes sustainability (A best → E worst). D/E or > 5kg CO₂ triggers a greener-swap suggestion.'

export function EcoBadge({ ecoScore, className = '' }) {
  const tone = ecoScoreTone(ecoScore)
  return (
    <Tooltip content={ECO_TOOLTIP}>
      <span
        className={`inline-flex items-center gap-2 rounded-xl px-3 py-1 text-xs font-semibold shadow-softSm ${tone} ${className}`}
      >
        EcoScore <span className="rounded-lg bg-eco-bg/20 px-2 py-0.5">{ecoScore}</span>
      </span>
    </Tooltip>
  )
}

