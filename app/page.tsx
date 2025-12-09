import { FaBook, FaSearch, FaHeart, FaShareAlt } from 'react-icons/fa'

export default function HomePage() {
  return (
    <div>
      <section className="hero">
        <h1>Your Personal Book Collection</h1>
        <p>Track, organize, and discover your reading journey in one beautiful space</p>
        <div className="features">
          <div className="feature-card">
            <FaBook size={40} />
            <h3>Track Books</h3>
            <p>Keep record of all books you own, want, or have read</p>
          </div>
          <div className="feature-card">
            <FaSearch size={40} />
            <h3>Discover</h3>
            <p>Find new books based on your reading preferences</p>
          </div>
          <div className="feature-card">
            <FaHeart size={40} />
            <h3>Favorites</h3>
            <p>Mark your favorite books and create custom collections</p>
          </div>
          <div className="feature-card">
            <FaShareAlt size={40} />
            <h3>Share</h3>
            <p>Share your reading lists with friends and fellow readers</p>
          </div>
        </div>
      </section>
    </div>
  )
}