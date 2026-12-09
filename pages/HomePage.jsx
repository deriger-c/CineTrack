import MovieCard from '../components/MovieCard.jsx'
import { useMovies } from '../hooks/useMovies.js'
import './HomePage.css'

const tmdbLogoUrl = 'https://www.themoviedb.org/assets/v4/logos/v2/blue_short-8e7b30f73a4020692ccca9c88bafe5dcb6f8a62a4c6bc55cd9ba82bb2cd95f6c.svg'

export default function HomePage() {
  const { movies, loading, error } = useMovies()

  return (
    <>
      <h1>CineTrack</h1>

      {loading && <p role="status">Loading movies…</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && (
        movies.length === 0 ? (
          <p>No movies found.</p>
        ) : (
          <ul className="movie-grid" aria-label="Movies">
            {movies.map((movie) => (
              <li key={movie.id}>
                <MovieCard movie={movie} />
              </li>
            ))}
          </ul>
        )
      )}

      <footer className="catalog-credits" aria-label="Credits">
        <a href="https://www.themoviedb.org">
          <img src={tmdbLogoUrl} alt="TMDB" width="80" />
        </a>
        <p>This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
      </footer>
    </>
  )
}
