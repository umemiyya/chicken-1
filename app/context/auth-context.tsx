'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface User {
  id: string
  email: string
  name: string
  role: 'user' | 'admin'
}

interface AuthContextType {
  user: User | null
  isLoggedIn: boolean
  login: (email: string, password: string) => { success: boolean; message?: string }
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Dummy credentials
const DUMMY_USERS = [
  {
    id: '1',
    email: 'user@example.com',
    password: 'password123',
    name: 'John Farmer',
    role: 'user' as const,
  },
  {
    id: '2',
    email: 'admin@example.com',
    password: 'admin123',
    name: 'Admin',
    role: 'admin' as const,
  },
]

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isHydrated, setIsHydrated] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('ayamai_user')
    if (stored) {
      try {
        setUser(JSON.parse(stored))
      } catch (err) {
        console.error('[v0] Failed to parse stored user:', err)
      }
    }
    setIsHydrated(true)
  }, [])

  const login = (email: string, password: string) => {
    const foundUser = DUMMY_USERS.find(
      (u) => u.email === email && u.password === password
    )

    if (foundUser) {
      const userData: User = {
        id: foundUser.id,
        email: foundUser.email,
        name: foundUser.name,
        role: foundUser.role,
      }
      setUser(userData)
      localStorage.setItem('ayamai_user', JSON.stringify(userData))
      return { success: true }
    }

    return {
      success: false,
      message: 'Email atau password salah',
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('ayamai_user')
  }

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    // Return a default context if not found (for development/ssr compatibility)
    return {
      user: null,
      isLoggedIn: false,
      login: () => ({ success: false, message: 'Auth context not available' }),
      logout: () => {},
    }
  }
  return context
}
