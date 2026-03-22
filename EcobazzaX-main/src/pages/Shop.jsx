import { useMemo, useState, useEffect } from 'react'
import { Container } from '../components/Container'
import { Input } from '../components/Input'
import { ProductCard } from '../components/ProductCard'
import { categories, products, filterByCategory, rankByLowEmission } from '../data/products'
import { useApp } from '../hooks/useApp'

const SORTS = [
  { id: 'featured', label: 'Featured' },
  { id: 'price_asc', label: 'Price: Low → High' },
  { id: 'price_desc', label: 'Price: High → Low' },
]

export function Shop() {
  const { actions } = useApp()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('featured')

  // AI STATES
  const [aiResult, setAiResult] = useState(null)
  const [recommendation, setRecommendation] = useState(null)

  // CALL BACKEND AI APIs
  useEffect(() => {

    // Prediction API
    fetch("http://localhost:5001/api/predict/102")
      .then(res => res.json())
      .then(data => setAiResult(data))
      .catch(err => console.error(err))

    // Recommendation API
    fetch("http://localhost:5001/api/recommend/102")
      .then(res => res.json())
      .then(data => setRecommendation(data))
      .catch(err => console.error(err))

  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = products

    // CATEGORY FILTERING (Your Task)
    if (category !== 'All') {
      list = filterByCategory(category)
    }

    // SEARCH FILTER
    if (q) {
      list = list.filter((p) => {
        const hay = `${p.name} ${p.description} ${p.category}`.toLowerCase()
        return hay.includes(q)
      })
    }

    // PRICE SORTING
    if (sort === 'price_asc') list = [...list].sort((a, b) => a.price - b.price)
    if (sort === 'price_desc') list = [...list].sort((a, b) => b.price - a.price)

    // LOW EMISSION RANKING (Your Task)
    list = rankByLowEmission(list)

    return list
  }, [query, category, sort])

  return (
    <Container>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-eco-primary">Shop</h1>
          <p className="mt-1 text-sm text-eco-primary/75">
            Search, filter, and sort products—then let EcoBazarX guide the cleanest choice.
          </p>

          {/* AI RESULT DISPLAY */}
          {aiResult && (
            <div className="mt-3 rounded-xl border p-3 bg-green-50">
              <p><strong>AI Sustainability Score:</strong> {aiResult.sustainabilityScore}</p>
              <p><strong>Emission Level:</strong> {aiResult.classification}</p>
            </div>
          )}

          {/* RECOMMENDATION DISPLAY */}
          {recommendation && recommendation.recommendedAlternative && (
            <div className="mt-3 rounded-xl border p-3 bg-blue-50">
              <p>
                <strong>Recommended Eco Alternative:</strong>{' '}
                {recommendation.recommendedAlternative.name}
              </p>
              <p>
                <strong>Better Carbon Emission:</strong>{' '}
                {recommendation.recommendedAlternative.carbonEmission}
              </p>
            </div>
          )}

        </div>

        <div className="grid gap-3 md:grid-cols-3 md:gap-4">
          <Input
            label="Search"
            placeholder="Try “bamboo”, “cotton”, “shampoo”…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <label className="block">
            <div className="mb-1 text-sm font-medium text-eco-primary">Category</div>
            <select
              className="w-full rounded-xl border border-eco-section bg-eco-bg/70 px-3 py-2 text-sm text-eco-primary shadow-softSm transition-all duration-300 focus-ring"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="All">All</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <div className="mb-1 text-sm font-medium text-eco-primary">Sort</div>
            <select
              className="w-full rounded-xl border border-eco-section bg-eco-bg/70 px-3 py-2 text-sm text-eco-primary shadow-softSm transition-all duration-300 focus-ring"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="mt-8 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={actions.addToCart} />
        ))}
      </div>

      {!filtered.length ? (
        <div className="mt-10 rounded-xl border border-eco-section bg-eco-section/20 px-5 py-4 text-sm text-eco-primary">
          No products match your filters. Try a different search term or category.
        </div>
      ) : null}
    </Container>
  )
}