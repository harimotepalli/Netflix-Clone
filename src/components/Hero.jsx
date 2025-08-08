import '../styles/Hero.css'

function Hero({ movie }) {
  if (!movie) return null

  const backgroundImage = movie.backdrop_path 
    ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
    : '/fallback.jpg'

  const truncateText = (text, maxLength) => {
    if (text?.length > maxLength) {
      return text.substring(0, maxLength) + '...'
    }
    return text
  }

  return (
    <section 
      className="hero"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.7)), url(${backgroundImage})`
      }}
    >
      <div className="hero-content">
        <h1 className="hero-title">{movie.title}</h1>
        <p className="hero-overview">
          {truncateText(movie.overview, 150)}
        </p>
        <div className="hero-buttons">
          <button className="play-button">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5V19L19 12L8 5Z"/>
            </svg>
            Play
          </button>
          <button className="info-button">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="16" x2="12" y2="12"/>
              <line x1="12" y1="8" x2="12.01" y2="8"/>
            </svg>
            More Info
          </button>
        </div>
        <div className="hero-meta">
          <span className="rating">
            ⭐ {movie.vote_average?.toFixed(1)}
          </span>
          <span className="year">
            {new Date(movie.release_date).getFullYear()}
          </span>
        </div>
      </div>
    </section>
  )
}

export default Hero