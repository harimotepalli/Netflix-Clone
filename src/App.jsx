import { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Carousel from './components/Carousel'
import Footer from './components/Footer'
import { getPopularMovies, getTopRatedMovies, getMoviesByGenre } from './utils/api'

function App() {
  const [featuredMovie, setFeaturedMovie] = useState(null)
  const [popularMovies, setPopularMovies] = useState([])
  const [topRatedMovies, setTopRatedMovies] = useState([])
  const [actionMovies, setActionMovies] = useState([])
  const [comedyMovies, setComedyMovies] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true)
        
        // Fetch all movie data
        const [popular, topRated, action, comedy] = await Promise.all([
          getPopularMovies(),
          getTopRatedMovies(),
          getMoviesByGenre(28), // Action genre
          getMoviesByGenre(35)  // Comedy genre
        ])

        setPopularMovies(popular.results || [])
        setTopRatedMovies(topRated.results || [])
        setActionMovies(action.results || [])
        setComedyMovies(comedy.results || [])
        
        // Set featured movie as first popular movie
        if (popular.results && popular.results.length > 0) {
          setFeaturedMovie(popular.results[0])
        }
      } catch (error) {
        console.error('Error fetching movies:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchMovies()
  }, [])

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading movies...</p>
      </div>
    )
  }

  return (
    <div className="App">
      <Header />
      {featuredMovie && <Hero movie={featuredMovie} />}
      <main className="main-content">
        <Carousel title="Popular on Netclix" movies={popularMovies} />
        <Carousel title="Top Rated" movies={topRatedMovies} />
        <Carousel title="Action Movies" movies={actionMovies} />
        <Carousel title="Comedy Movies" movies={comedyMovies} />
      </main>
      <Footer />
    </div>
  )
}

export default App