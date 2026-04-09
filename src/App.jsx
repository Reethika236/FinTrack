import { useState } from 'react'
import { AppProvider } from './context/AppContext'
import Dashboard from './pages/Dashboard'
import RoleSwitcher from './components/RoleSwitcher'
import { useApp } from './context/AppContext'

// Inner component so it can consume context
function AppShell() {
  const { darkMode, setDarkMode } = useApp()
  const [activePage, setActivePage] = useState('dashboard')

  const navItems = [
    { id: 'dashboard',    label: '📊 Dashboard'    },
    { id: 'transactions', label: '💳 Transactions'  },
    { id: 'insights',     label: '💡 Insights'      },
  ]

  return (
    <div className="d-flex" style={{ minHeight: '100vh' }}>
      {/* Sidebar */}
      <div className="sidebar d-none d-md-flex flex-column p-3">
        <div className="fw-semibold mb-4 fs-6">💰 FinTrack</div>
        <nav className="nav flex-column gap-1 flex-grow-1">
          {navItems.map(item => (
            <button
              key={item.id}
              className={`nav-link text-start border-0 bg-transparent ${activePage === item.id ? 'active' : ''}`}
              onClick={() => setActivePage(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
        {/* Dark mode toggle at bottom of sidebar */}
        <div className="d-flex align-items-center gap-2 mt-auto pt-3 border-top">
          <span className="text-muted" style={{ fontSize: 13 }}>Dark mode</span>
          <div className="form-check form-switch mb-0 ms-auto">
            <input
              className="form-check-input"
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(d => !d)}
            />
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-grow-1" style={{ minWidth: 0 }}>
        {/* Top navbar (mobile + role switcher) */}
        <nav className="navbar px-3 py-2 border-bottom sticky-top bg-white" style={{ zIndex: 10 }}>
          <span className="navbar-brand fw-semibold mb-0 d-md-none">💰 FinTrack</span>
          <div className="ms-auto d-flex align-items-center gap-3">
            <RoleSwitcher />
            <div className="form-check form-switch mb-0 d-md-none">
              <input
                className="form-check-input"
                type="checkbox"
                checked={darkMode}
                onChange={() => setDarkMode(d => !d)}
              />
            </div>
          </div>
        </nav>

        {/* Mobile bottom nav */}
        <div className="d-flex d-md-none border-top bg-white fixed-bottom justify-content-around py-2">
          {navItems.map(item => (
            <button
              key={item.id}
              className={`btn btn-sm ${activePage === item.id ? 'btn-primary' : 'btn-light'}`}
              style={{ fontSize: 12 }}
              onClick={() => setActivePage(item.id)}
            >
              {item.label.split(' ')[0]}
            </button>
          ))}
        </div>

        <div className="p-3 p-md-4" style={{ paddingBottom: 72 }}>
          <Dashboard activePage={activePage} />
        </div>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  )
}