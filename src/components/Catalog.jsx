import { useState } from 'react'
import { BOOKS, PRICE_RANGES } from '../data/books'
import Filters from './Filters'
import BookCard from './BookCard'

export default function Catalog() {
  const [selectedGenre, setSelectedGenre] = useState('All')
  const [selectedPrice, setSelectedPrice] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')

  const priceRange = PRICE_RANGES[selectedPrice]

  const filtered = BOOKS.filter(book => {
    const matchGenre = selectedGenre === 'All' || book.genre === selectedGenre
    const matchPrice = book.price >= priceRange.min && book.price < priceRange.max
    const matchSearch =
      searchQuery.trim() === '' ||
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase())
    return matchGenre && matchPrice && matchSearch
  })

  const handleClear = () => {
    setSelectedGenre('All')
    setSelectedPrice(0)
    setSearchQuery('')
  }

  return (
    <main className="catalog-layout container">
      <div className="catalog-search-row">
        <h1 className="catalog-heading">Browse Books</h1>
        <div className="search-wrap">
          <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="search"
            className="search-input"
            placeholder="Search by title or author…"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            aria-label="Search books"
          />
        </div>
      </div>

      <div className="catalog-body">
        <Filters
          selectedGenre={selectedGenre}
          onGenreChange={setSelectedGenre}
          selectedPrice={selectedPrice}
          onPriceChange={setSelectedPrice}
          onClear={handleClear}
        />

        <section className="book-grid-section">
          {filtered.length === 0 ? (
            <div className="no-results">
              <p>No books match your filters.</p>
              <button className="clear-btn" onClick={handleClear}>Clear filters</button>
            </div>
          ) : (
            <>
              <p className="result-count">{filtered.length} book{filtered.length !== 1 ? 's' : ''} found</p>
              <div className="book-grid">
                {filtered.map(book => (
                  <BookCard key={book.id} book={book} />
                ))}
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  )
}
