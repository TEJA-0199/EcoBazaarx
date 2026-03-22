import { Link } from 'react-router-dom'
import { formatMoney } from '../utils/money'
import { EcoBadge } from './EcoBadge'
import { Button } from './Button'

export function ProductCard({ product, onAdd }) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-xl bg-eco-bg shadow-softSm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft">
      <Link to={`/product/${product.id}`} className="block">
        <div className="aspect-[4/3] overflow-hidden bg-eco-section/30">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              to={`/product/${product.id}`}
              className="line-clamp-2 text-sm font-semibold text-eco-primary transition-colors duration-300 hover:text-eco-hover"
            >
              {product.name}
            </Link>
            <div className="mt-1 text-xs text-eco-primary/70">{product.category}</div>
          </div>
          <EcoBadge ecoScore={product.ecoScore} />
        </div>

        <div className="mt-auto flex items-center justify-between gap-3">
          <div className="text-base font-semibold text-eco-primary">{formatMoney(product.price)}</div>
          <Button onClick={() => onAdd(product.id)} className="lift">
            Add
          </Button>
        </div>
      </div>
    </div>
  )
}

