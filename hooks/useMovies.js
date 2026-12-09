import { useEffect, useState } from 'react'
import { fetchMovies } from '../services/catalogApi.js'

export function useMovies() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    fetchMovies(signal)
      .then((results) => {
        if (!signal.aborted) setMovies(results)
      })
      .catch((requestError) => {
        if (!signal.aborted) {
          setError(requestError.response?.data?.message || requestError.message)
        }
      })
      .finally(() => {
        if (!signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [])

  return { movies, loading, error }
}
