import { useState } from 'react'
import { BookOpen, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react'
import { ingredients, recipes } from '../data/atelierRecipes'

export default function RecipeHints() {
  const [page, setPage] = useState(0)
  const [count, reveal] = useState(0)
  const recipe = recipes[page]
  const parts = recipe.ids.map((id) => ingredients[id])
  function turn(index: number) {
    setPage((index + recipes.length) % recipes.length)
    reveal(0)
  }
  return (
    <section
      className="wc-book"
      id="recipe-hints"
      aria-labelledby="recipe-title"
    >
      <div>
        <h3 id="recipe-title">
          <BookOpen aria-hidden size={22} /> Recipe hints
        </h3>
        <div className="wc-leaf">
          <button aria-label="Previous recipe" onClick={() => turn(page - 1)}>
            <ChevronLeft />
          </button>
          <select
            aria-label="Choose a recipe"
            value={page}
            onChange={(e) => turn(Number(e.target.value))}
          >
            {recipes.map(({ name }, i) => (
              <option key={name} value={i}>
                {name}
              </option>
            ))}
          </select>
          <button aria-label="Next recipe" onClick={() => turn(page + 1)}>
            <ChevronRight />
          </button>
        </div>
        <small>
          Recipe {page + 1} of {recipes.length} · {parts.length} ingredients
        </small>
      </div>
      <div>
        <div aria-live="polite" aria-atomic="true">
          <p>{recipe.hint}</p>
          {parts.some((part) => !part.shop) && (
            <p className="wc-unavailable">
              Book only · The demo shop doesn’t stock every ingredient for this
              recipe.
            </p>
          )}
          {count > 0 && (
            <ul>
              {parts.slice(0, count).map(({ name, jar, shop }) => (
                <li key={name}>
                  <strong>{name}</strong>
                  <span>
                    Shop · {shop ? <bdi lang="he">{shop}</bdi> : 'Unavailable'}
                  </span>
                  <span>
                    Cauldron · <bdi lang="he">{jar}</bdi>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <button
          className="wc-reveal"
          onClick={() => reveal(count === parts.length ? 0 : count + 1)}
        >
          <Sparkles size={15} aria-hidden />
          {count === parts.length
            ? 'Hide ingredients'
            : count
              ? 'Reveal next ingredient'
              : 'Reveal first ingredient'}
        </button>
      </div>
    </section>
  )
}
