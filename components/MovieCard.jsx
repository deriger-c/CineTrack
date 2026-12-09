import { Link } from 'react-router-dom'
import './MovieCard.css'

const posterBaseUrl = 'https://image.tmdb.org/t/p/w500'

export default function MovieCard({ movie }) {
  const year = movie.release_date?.slice(0, 4)

  return (
    <Link className="movie-card" to={`/item/movie/${movie.id}`}>
      {movie.poster_path ? (
        <img
          className="movie-card__poster"
          src={`${posterBaseUrl}${movie.poster_path}`}
          alt=""
          width="500"
          height="750"
          loading="lazy"
        />
      ) : (
        <div className="movie-card__poster movie-card__placeholder">No poster</div>
      )}

      <div className="movie-card__body">
        <h2>{movie.title}</h2>
        {year && <p>{year}</p>}
      </div>
    </Link>
  )
}
