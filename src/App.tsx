import { NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { PortfolioPage } from './pages/PortfolioPage'
import { AdminPanel } from './pages/AdminPanel'
import { ThemeToggle } from './components/ThemeToggle'

export default function App() {
  const location = useLocation()

  return (
    <div className="app-shell">
      <nav className="floating-nav glass-card">
        <div className="nav-title">
          <span className="dot" />
          <span>Portfolio Panel</span>
        </div>
        <div className="nav-actions">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Portfolio
          </NavLink>
          <NavLink
            to="/admin"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Admin
          </NavLink>
          <ThemeToggle />
        </div>
      </nav>

      <main key={location.pathname}>
        <Routes>
          <Route path="/" element={<PortfolioPage />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </main>

      <Toaster
        position="bottom-right"
        toastOptions={{
          className: 'glass-card toast-card'
        }}
      />
    </div>
  )
}


