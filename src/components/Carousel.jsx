import { useRef, useState } from 'react'
import '../styles/Carousel.css'

function Carousel({ title, movies }) {
  const scrollContainerRef = useRef(null)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(true)

  const getImageUrl = (path) => {
    return path ? `https://image.tmdb.org/t/p/w500${path}` : '/fallback.jpg'
  }

  const handleScroll = () => {
    const container = scrollContainerRef.current
    if (container) {
      setShowLeftArrow(container.scrollLeft > 0)
      setShowRightArrow(
        container.scrollLeft < container.scrollWidth - container.clientWidth
      )
    }
  }

  const scroll = (direction) => {
    const container = scrollContainerRef.current
    if (container) {
      const scrollAmount = container.clientWidth * 0.8
      const newScrollLeft = container.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount)
      
      container.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      })
    }
  }

  if (!movies || movies.length === 0) {
    return (
      <section className="carousel">
        <h2 className="carousel-title">{title}</h2>
        <p className="carousel-empty">No movies available</p>
      </section>
    )
  }

  return (
    <section className="carousel">
      <h2 className="carousel-title">{title}</h2>
      <div className="carousel-container">
        {showLeftArrow && (
          <button 
            className="carousel-arrow carousel-arrow-left"
            onClick={() => scroll('left')}
            aria-label="Scroll left"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M15.41 7.41L14 6L8 12L14 18L15.41 16.59L10.83 12Z"/>
            </svg>
          </button>
        )}
        
        <div 
          className="carousel-scroll"
          ref={scrollContainerRef}
          onScroll={handleScroll}
        >
          {movies.map((movie) => (
            <div key={movie.id} className="movie-card">
              <img 
                src={getImageUrl(movie.poster_path)}
                alt={movie.title}
                className="movie-poster"
                loading="lazy"
                onError={(e) => {
                  e.target.src = '/fallback.jpg'
                }}
              />
              <div className="movie-info">
                <h3 className="movie-title">{movie.title}</h3>
                <div className="movie-meta">
                  <span className="movie-rating">
                    ⭐ {movie.vote_average?.toFixed(1)}
                  </span>
                  <span className="movie-year">
                    {new Date(movie.release_date).getFullYear()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {showRightArrow && (
          <button 
            className="carousel-arrow carousel-arrow-right"
            onClick={() => scroll('right')}
            aria-label="Scroll right"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8.59 16.59L10 18L16 12L10 6L8.59 7.41L13.17 12Z"/>
            </svg>
          </button>
        )}
      </div>
    </section>
  )
}

export default Carousel