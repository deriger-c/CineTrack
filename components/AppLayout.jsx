import { Outlet } from 'react-router-dom'
import '../src/App.css'

export default function AppLayout() {
    return (
        <main className="app">
            <Outlet />
        </main>
    )
}