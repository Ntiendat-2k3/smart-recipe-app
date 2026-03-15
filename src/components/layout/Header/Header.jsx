import { Link, useLocation } from 'react-router-dom'
import { ROUTES } from '@/router/routes'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  const location = useLocation()

  const navLinks = [
    { path: ROUTES.HOME, label: 'Trang chủ', icon: '🐾' },
    { path: ROUTES.SAVED, label: 'Đã lưu', icon: '😻' },
  ]

  return (
    <header className="sticky top-0 z-40 bg-surface-50/80 dark:bg-surface-900/80 backdrop-blur-xl border-b border-surface-100 dark:border-surface-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to={ROUTES.HOME} className="flex items-center gap-2.5 group">
            <span className="text-3xl group-hover:animate-bounce-in transition-transform">🐱‍🍳</span>
            <div>
              <h1 className="text-lg font-bold bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
                Mèo Đầu Bếp
              </h1>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-2">
            {navLinks.map(link => {
              const isActive = location.pathname === link.path
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-2 px-3 py-2 sm:px-4 rounded-xl text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/30'
                      : 'text-surface-500 hover:text-surface-700 hover:bg-surface-100 dark:hover:bg-surface-800'
                  }`}
                >
                  <span>{link.icon}</span>
                  <span className="hidden sm:block">{link.label}</span>
                </Link>
              )
            })}
            
            <div className="w-px h-6 bg-surface-200 mx-1"></div>
            
            <ThemeToggle />
          </nav>
        </div>
      </div>
    </header>
  )
}
