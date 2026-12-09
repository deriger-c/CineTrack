import axios from 'axios'

const catalogApi = axios.create({
  baseURL: '/api/catalog',
})

export async function fetchMovies(signal) {
  const { data } = await catalogApi.get('/movies', { signal })

  if (!Array.isArray(data?.results)) {
    throw new Error('The server returned an invalid movie catalog.')
  }

  return data.results
}
