import React, { useState, useContext, useEffect } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import axios from 'axios'
import { AuthContext } from '../context/AuthContext'
import { APP_URI } from '../conf.js'

export default function SignIn() {
  const [loginStr, setLoginStr] = useState('')
  const [password, setPassword] = useState('')
  const [erreur, setErreur] = useState('')
  
  const { user, login } = useContext(AuthContext)
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const redirectionPath = searchParams.get('next') || '/'

  useEffect(() => {
    if (user) {
      navigate(redirectionPath)
    }
  }, [user, navigate, redirectionPath])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErreur('')

    if (!loginStr || !password) {
      setErreur('Veuillez remplir tous les champs.')
      return
    }

    try {
      const response = await axios.post(`${APP_URI}/auth/login`, { loginStr, password })
      
      if (response.data.status) {
        login(response.data.user, response.data.token)
        navigate(redirectionPath)
      } else {
        setErreur(response.data.message || 'Identifiants incorrects.')
      }
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur lors de la connexion au serveur.')
    }
  }

  return (
    <main style={{ maxWidth: '400px', margin: '4rem auto', padding: '2rem', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Connexion</h2>
      
      {erreur && (
        <div style={{ color: 'red', backgroundColor: '#ffe6e6', padding: '0.5rem', borderRadius: '4px', marginBottom: '1rem', textAlign: 'center' }}>
          {erreur}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Nom d'utilisateur ou Adresse Email :</label>
          <input 
type="text" 
            style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
            value={loginStr} 
            onChange={(e) => setLoginStr(e.target.value)} 
            placeholder="Username ou exemple@mail.com"
          />
        </div>
        
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Mot de passe :</label>
          <input 
            type="password" 
            style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            placeholder="Votre mot de passe"
          />
        </div>

        <button type="submit" className="ajout-panier-btn" style={{ width: '100%', padding: '0.75rem', cursor: 'pointer' }}>
          Se connecter
        </button>
        <div style={{ marginTop: '1.2rem', textAlign: 'center' }}>
          <Link 
            to="/forgot-password" 
            style={{ fontSize: '0.9rem', color: '#007bff', textDecoration: 'none', fontWeight: '500' }}
            onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
            onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
          >
            Mot de passe oublié ?
          </Link>
        </div>
      </form>
    </main>
  )
}