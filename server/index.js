import express from 'express'

const app = express()
const port = 3001
const tmdbUrl = 'https://api.themoviedb.org/3/discover/movie'

app.get('/api/catalog/movies', async (_request, response) => {
  const token = process.env.TMDB_READ_TOKEN?.trim()

  if (!token) {
    return response.status(503).json({ message: 'TMDB_READ_TOKEN is missing.' })
  }

  try {
    const tmdbResponse = await fetch(tmdbUrl, {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      },
      signal: AbortSignal.timeout(10_000),
    })

    if (!tmdbResponse.ok) {
      return response.status(502).json({
        message: `TMDB returned HTTP ${tmdbResponse.status}.`,
      })
    }

    const catalog = await tmdbResponse.json()

    if (!Array.isArray(catalog?.results)) {
      return response.status(502).json({ message: 'TMDB returned an invalid catalog.' })
    }

    return response.json(catalog)
  } catch (error) {
    if (error.name === 'TimeoutError') {
      return response.status(504).json({ message: 'TMDB request timed out.' })
    }

    return response.status(502).json({ message: 'Could not load the TMDB catalog.' })
  }
})

app.listen(port, '127.0.0.1', () => {
  console.info(`CineTrack API running at http://127.0.0.1:${port}`)
})
