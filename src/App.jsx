import { Route, Routes } from 'react-router-dom'
import AppLayout from '../components/AppLayout.jsx'
import HomePage from '../pages/HomePage.jsx'
import ItemDetailsPage from '../pages/ItemDetailsPage.jsx'
import LoginPage from '../pages/LoginPage.jsx'
import ProfilePage from '../pages/ProfilePage.jsx'
import WatchlistPage from '../pages/WatchlistPage.jsx'
import NotFoundPage from '../pages/NotFoundPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/item/:type/:id" element={<ItemDetailsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/watchlist" element={<WatchlistPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}