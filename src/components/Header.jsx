import { useState, useEffect, useRef } from 'react'
import { searchMovies } from '../utils/api'
import '../styles/Header.css'

function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const searchRef = useRef(null)
  const timeoutRef = useRef(null)

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Debounced search
  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    if (searchQuery.trim()) {
      timeoutRef.current = setTimeout(async () => {
        try {
          const results = await searchMovies(searchQuery)
          setSearchResults(results.results?.slice(0, 5) || [])
        } catch (error) {
          console.error('Search error:', error)
          setSearchResults([])
        }
      }, 500)
    } else {
      setSearchResults([])
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [searchQuery])

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false)
        setSearchQuery('')
        setSearchResults([])
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen)
    if (!isSearchOpen) {
      setSearchQuery('')
      setSearchResults([])
    }
  }

  const getImageUrl = (path) => {
    return path ? `https://image.tmdb.org/t/p/w92${path}` : '/fallback.jpg'
  }

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-content">
        <div className="header-left">
          <div className="logo">
            <h1>NETCLIX</h1>
          </div>
          <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
            <a href="#home">Home</a>
            <a href="#movies">Movies</a>
            <a href="#tv">TV Shows</a>
            <a href="#new">New & Popular</a>
            <a href="#list">My List</a>
          </nav>
        </div>

        <div className="header-right">
          <div className="search-container" ref={searchRef}>
            <button 
              className="search-toggle"
              onClick={toggleSearch}
              aria-label="Search movies"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="21 21L16.5 16.5M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            
            {isSearchOpen && (
              <div className="search-input-container">
                <input
                  type="text"
                  placeholder="Search movies..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                  autoFocus
                />
                {searchResults.length > 0 && (
                  <div className="search-results">
                    {searchResults.map((movie) => (
                      <div key={movie.id} className="search-result-item">
                        <img 
                          src={getImageUrl(movie.poster_path)} 
                          alt={movie.title}
                          loading="lazy"
                        />
                        <div className="search-result-info">
                          <h4>{movie.title}</h4>
                          <p>{new Date(movie.release_date).getFullYear()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="user-profile">
            <img 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
              alt="User profile" 
              className="profile-avatar"
            />
          </div>

          <button 
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header