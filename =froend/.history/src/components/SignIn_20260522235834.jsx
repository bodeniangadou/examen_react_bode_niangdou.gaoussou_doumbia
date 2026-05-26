import React, { useState, useContext, useEffect } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import axios from 'axios'
import { AuthContext } from '../context/AuthContext'
import { APP_URI } from '../conf.js'

// Changement du nom de la fonction pour correspondre à ton App.jsx
export default function SignIn() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [erreur, setErreur] = useState('')
  
  const { user, login } = useContext(AuthContext)
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  // Récupère le paramètre "?next=..." ou met l'accueil "/" par défaut
  const redirectionPath = searchParams.get('next') || '/'

  // Règle : Si déjà connecté, interdiction de rester ici -> Redirection automatique
  useEffect(() => {
    if (user) {
      navigate(redirectionPath)
    }
  }, [user, navigate, redirectionPath])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErreur('')

    if (!email || !password) {
      setErreur('Veuillez remplir tous les champs.')
      return
    }

    try {
      // API d'authentification backend
      const response = await axios.post(`${APP_URI}/auth/login`, { email, password })
      
      if (response.data.status) {
        // Sauvegarde dans le context global
        login(response.data.user, response.data.token)
        // Redirection vers la page "next" (ou home par défaut)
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
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Adresse Email :</label>
          <input 
            type="email" 
            style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="votre.email@exemple.com"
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
      </form>
    </main>
  )
}