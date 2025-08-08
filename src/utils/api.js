import axios from 'axios'

// Replace with your actual TMDb API key
const API_KEY = 'YOUR_TMDB_API_KEY'
const BASE_URL = 'https://api.themoviedb.org/3'

// Create axios instance with default config
const api = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY
  }
})

// For demo purposes, we'll use a mock API key warning
if (API_KEY === 'YOUR_TMDB_API_KEY') {
  console.warn('Please replace YOUR_TMDB_API_KEY with your actual TMDb API key')
  console.warn('Get your API key from: https://www.themoviedb.org/settings/api')
}

export const getPopularMovies = async (page = 1) => {
  try {
    const response = await api.get('/movie/popular', { params: { page } })
    return response.data
  } catch (error) {
    console.error('Error fetching popular movies:', error)
    return { results: [] }
  }
}

export const getTopRatedMovies = async (page = 1) => {
  try {
    const response = await api.get('/movie/top_rated', { params: { page } })
    return response.data
  } catch (error) {
    console.error('Error fetching top rated movies:', error)
    return { results: [] }
  }
}

export const getMoviesByGenre = async (genreId, page = 1) => {
  try {
    const response = await api.get('/discover/movie', {
      params: {
        with_genres: genreId,
        page
      }
    })
    return response.data
  } catch (error) {
    console.error('Error fetching movies by genre:', error)
    return { results: [] }
  }
}

export const searchMovies = async (query, page = 1) => {
  try {
    const response = await api.get('/search/movie', {
      params: {
        query,
        page
      }
    })
    return response.data
  } catch (error) {
    console.error('Error searching movies:', error)
    return { results: [] }
  }
}

export const getMovieDetails = async (movieId) => {
  try {
    const response = await api.get(`/movie/${movieId}`)
    return response.data
  } catch (error) {
    console.error('Error fetching movie details:', error)
    return null
  }
}

export const getGenres = async () => {
  try {
    const response = await api.get('/genre/movie/list')
    return response.data.genres
  } catch (error) {
    console.error('Error fetching genres:', error)
    return []
  }
}