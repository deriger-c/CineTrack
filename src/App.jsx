import { Link, Route, Routes, useParams } from 'react-router-dom'
import './App.css'

function Home() {
  return (
    <>
      <h1>CineTrack</h1>
      <p>Discover movies and TV shows and keep a personal watchlist.</p>
    </>
  )
}

function ItemDetails() {
  const { type, id } = useParams()

  return (
    <>
      <h1>Title details</h1>
      <p>Type {type} · ID {id}</p>
      <Link to="/">Back to catalog</Link>
    </>
  )
}

function NotFound() {
  return (
    <>
      <h1>404 — Page not found</h1>
      <Link to="/">Back to catalog</Link>
    </>
  )
}

export default function App() {
  return (
    <main className="app">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/item/:type/:id" element={<ItemDetails />} />
        <Route path="/login" element={<h1>Sign in</h1>} />
        <Route path="/profile" element={<h1>Profile</h1>} />
        <Route path="/watchlist" element={<h1>Watchlist</h1>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
  )
}