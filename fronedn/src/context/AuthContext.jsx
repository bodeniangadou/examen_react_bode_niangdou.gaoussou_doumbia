import React, { createContext, useState, useEffect } from 'react'

export const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('eshop_token') || null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedUser = localStorage.getItem('eshop_user')
    if (savedUser && token) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [token])

  const login = (userData, userToken) => {
    localStorage.setItem('eshop_token', userToken)
    localStorage.setItem('eshop_user', JSON.stringify(userData))
    setToken(userToken)
    setUser(userData)
  }

  const logout = () => {
    localStorage.removeItem('eshop_token')
    localStorage.removeItem('eshop_user')
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  )
}