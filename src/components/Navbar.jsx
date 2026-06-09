import { LogOut, User } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="flex items-center justify-between p-6 bg-slate-900/80 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50">
      <div className="flex items-center gap-4">
        <Link to={isAuthenticated ? '/dashboard' : '/login'} className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-tr from-primary-600 to-primary-400 rounded-lg shadow-lg shadow-primary-500/20" />
          <span className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            FormFlow
          </span>
        </Link>

        {isAuthenticated && (
          <nav className="hidden sm:flex items-center gap-4 text-sm">
            <Link
              to="/dashboard"
              className={location.pathname === '/dashboard' ? 'text-white' : 'text-slate-400 hover:text-white transition-colors'}
            >
              Dashboard
            </Link>
          </nav>
        )}
      </div>

      {isAuthenticated ? (
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full">
            <User className="w-4 h-4 text-primary-400" />
            <span className="text-sm font-medium text-slate-300">{user?.name || user?.email}</span>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-2 px-3 py-2 text-slate-300 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
            title="Log out"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      ) : (
        <Link to="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
          Login
        </Link>
      )}
    </header>
  )
}
