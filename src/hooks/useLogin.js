import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginUser } from '../api/auth'
import { useAuth } from '../context/AuthContext'

export const useLogin = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleLogin = async ({ email, password }) => {
    if (!email || !password) {
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const data = await loginUser({ email, password })
      login(data.user, data.token)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Login failed')
    } finally {
      setIsLoading(false)
    }
  }

  return {
    handleLogin,
    isLoading,
    error,
    clearError: () => setError(null),
  }
}
