import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'
import { useAuth } from './context/AuthContext'
import LoginForm from './features/LoginForm'
import OrdersList from './features/OrdersList'

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-12 flex flex-col items-center">
        {children}
      </main>

      <footer className="py-8 text-center border-t border-white/5">
        <p className="text-slate-500 text-sm">
          Built with &hearts; for the React Testing Challenge.
        </p>
      </footer>
    </div>
  )
}

const Dashboard = () => {
  return (
    <Layout>
      <div className="w-full flex flex-col items-center">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-white mb-3">Your Orders</h2>
          <p className="text-slate-400">Manage and track your recent activity.</p>
        </div>
        <OrdersList />
      </div>
    </Layout>
  )
}

const Settings = () => {
  return (
    <Layout>
      <div className="w-full max-w-2xl rounded-3xl border border-white/10 bg-white/5 p-8">
        <h2 className="text-3xl font-bold text-white mb-3">Settings</h2>
        <p className="text-slate-400">Account preferences are available only to authenticated users.</p>
      </div>
    </Layout>
  )
}

const Profile = () => {
  const { user } = useAuth()

  return (
    <Layout>
      <div className="w-full max-w-2xl rounded-3xl border border-white/10 bg-white/5 p-8">
        <h2 className="text-3xl font-bold text-white mb-3">Profile</h2>
        <p className="text-slate-300">Signed in as {user?.name || user?.email}</p>
      </div>
    </Layout>
  )
}

const Login = () => {
  const { isAuthenticated } = useAuth()

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <div className="min-h-screen bg-[#0f172a] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary-900/20 via-slate-900 to-slate-950 flex flex-col items-center justify-center p-6">
      <div className="mb-12 flex items-center gap-3 scale-125">
        <div className="w-10 h-10 bg-gradient-to-tr from-primary-600 to-primary-400 rounded-xl shadow-2xl shadow-primary-500/40" />
        <span className="text-3xl font-black tracking-tight text-white uppercase italic">
          FormFlow
        </span>
      </div>
      <LoginForm />
      <div className="mt-8 text-slate-500 text-sm flex items-center gap-1.5 opacity-60">
        <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
        All systems operational
      </div>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <Settings />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
