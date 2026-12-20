import { useRef } from 'react'
import Container from '../../ui/Container'
import { PORTFOLIO_FILTERS } from '../../data/site'

export default function PortfolioSection({ activeFilter, onFilterChange }) {
  const tabRefs = useRef([])

  const handleKeyDown = (event, index) => {
    let nextIndex = null
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % PORTFOLIO_FILTERS.length
    } else if (event.key === 'ArrowLeft') {
      nextIndex =
        (index - 1 + PORTFOLIO_FILTERS.length) % PORTFOLIO_FILTERS.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = PORTFOLIO_FILTERS.length - 1
    }

    if (nextIndex !== null) {
      event.preventDefault()
      onFilterChange(PORTFOLIO_FILTERS[nextIndex].id)
      tabRefs.current[nextIndex]?.focus()
    }
  }

  return (
    <section id="portafolio" aria-label="Filtro de obras">
      <Container className="pt-section pb-gutter-xl">
        <div
          role="tablist"
          aria-label="Categorías del portafolio"
          className="flex items-center gap-gutter-xl overflow-x-auto border-b border-light-outline"
        >
          {PORTFOLIO_FILTERS.map((filter, index) => {
            const isActive = activeFilter === filter.id
            return (
              <button
                key={filter.id}
                ref={(el) => {
                  tabRefs.current[index] = el
                }}
                type="button"
                role="tab"
                id={`filter-${filter.id}`}
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => onFilterChange(filter.id)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={`relative whitespace-nowrap border-b-2 pb-gutter-md transition-colors duration-200 ease-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-gold ${isActive
                  ? 'border-accent-gold text-light-on-surface'
                  : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
              >
                <span className="font-label text-label-sm uppercase">
                  {filter.label}
                </span>
              </button>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
