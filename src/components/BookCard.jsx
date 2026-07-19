import { useCart } from '../context/CartContext'

function StarRating({ rating }) {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5
  const empty = 5 - full - (half ? 1 : 0)
  return (
    <span className="stars" aria-label={`${rating} out of 5 stars`}>
      {'★'.repeat(full)}
      {half ? '½' : ''}
      {'☆'.repeat(empty)}
    </span>
  )
}

export default function BookCard({ book }) {
  const { dispatch } = useCart()

  const handleAdd = () => {
    dispatch({ type: 'ADD_ITEM', book })
  }

  return (
    <article className="book-card">
      <div className="book-cover-wrap">
        <img
          src={book.cover}
          alt={`Cover of ${book.title}`}
          className="book-cover"
          loading="lazy"
        />
        <span className="book-genre-tag">{book.genre}</span>
      </div>
      <div className="book-info">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">by {book.author}</p>
        <div className="book-rating">
          <StarRating rating={book.rating} />
          <span className="book-rating-num">{book.rating}</span>
        </div>
        <p className="book-desc">{book.description}</p>
        <div className="book-footer">
          <span className="book-price">${book.price.toFixed(2)}</span>
          <button className="add-to-cart-btn" onClick={handleAdd}>
            Add to cart
          </button>
        </div>
      </div>
    </article>
  )
}
