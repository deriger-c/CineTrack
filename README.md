# CineTrack

An individual Fullstack UI course project for browsing movies and TV shows and keeping a personal watchlist.

## Development

Use Node.js 24 LTS. Install the locked dependencies with `npm ci`.

Copy `.env.example` to `.env.local` and set `TMDB_READ_TOKEN` to your API Read Access Token from TMDB. Express reads the token from this file when it starts.

Run `npm run dev:api` in one terminal and `npm run dev` in another. Open `/api/catalog/movies` on the Vite URL to check the catalog response.

Run the code checks and build the production files.

```bash
npm run lint
npm run build
```
