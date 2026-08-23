import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const u = localStorage.getItem('ld_user')
      return u ? JSON.parse(u) : null
    } catch {
      return null
    }
  })
  const [loading, setLoading] = useState(false)

  const login = async (email, password) => {
    setLoading(true)
    // TODO: replace with axios call to /api/auth/login
    await new Promise((r) => setTimeout(r, 900))
    const mockUser = { id: 1, name: 'Ali Khan', email, phone: '+92 300 000 0000', avatar: null }
    setUser(mockUser)
    localStorage.setItem('ld_user', JSON.stringify(mockUser))
    setLoading(false)
    return mockUser
  }

  const register = async (data) => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 900))
    const mockUser = { id: 2, name: data.name, email: data.email, phone: data.phone, avatar: null }
    setUser(mockUser)
    localStorage.setItem('ld_user', JSON.stringify(mockUser))
    setLoading(false)
    return mockUser
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('ld_user')
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
