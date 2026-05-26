import React, { useContext, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

export default function Deconnexion() {
  const { logout } = useContext(AuthContext)
  const navigate = useNavigate()

  useEffect(() => {
    // 1. Déconnexion (Nettoyage du state et du localStorage)
    logout()
    // 2. Redirection immédiate vers le home "/"
    navigate('/')
  }, [logout, navigate])

  return (
    <div style={{ textAlign: 'center', padding: '4rem' }}>
      <h3>Déconnexion en cours...</h3>
    </div>
  )
}