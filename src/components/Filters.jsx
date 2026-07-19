import { useState } from 'react'
import { GENRES, PRICE_RANGES } from '../data/books'

export default function Filters({ selectedGenre, onGenreChange, selectedPrice, onPriceChange, onClear }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const hasActiveFilters = selectedGenre !== 'All' || selectedPrice !== 0

  return (
    <aside className="filters">
      <div className="filters-header">
        <h2 className="filters-title">Filters</h2>
        {hasActiveFilters && (
          <button className="clear-btn" onClick={onClear}>Clear all</button>
        )}
        <button
          className="filters-toggle"
          onClick={() => setMobileOpen(v => !v)}
          aria-expanded={mobileOpen}
          aria-controls="filter-body"
        >
          {mobileOpen ? 'Hide' : 'Show'} filters
        </button>
      </div>

      <div id="filter-body" className={`filters-body${mobileOpen ? ' filters-body--open' : ''}`}>
        <fieldset className="filter-group">
          <legend className="filter-group-label">Genre</legend>
          <div className="filter-options">
            {GENRES.map(genre => (
              <label key={genre} className={`filter-option${selectedGenre === genre ? ' filter-option--active' : ''}`}>
                <input
                  type="radio"
                  name="genre"
                  value={genre}
                  checked={selectedGenre === genre}
                  onChange={() => onGenreChange(genre)}
                />
                {genre}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="filter-group">
          <legend className="filter-group-label">Price Range</legend>
          <div className="filter-options">
            {PRICE_RANGES.map((range, idx) => (
              <label key={range.label} className={`filter-option${selectedPrice === idx ? ' filter-option--active' : ''}`}>
                <input
                  type="radio"
                  name="price"
                  value={idx}
                  checked={selectedPrice === idx}
                  onChange={() => onPriceChange(idx)}
                />
                {range.label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
    </aside>
  )
}
