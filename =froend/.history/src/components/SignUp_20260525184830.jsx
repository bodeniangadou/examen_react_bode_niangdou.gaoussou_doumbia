import React, { useState, useContext } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import { AuthContext } from '../context/AuthContext'
import { APP_URI } from '../conf.js'

export default function SignUp() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [erreur, setErreur] = useState('')
  const [loading, setLoading] = useState(false)

  const { login } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErreur('')

    // 1. Validations de base au frontend
    if (!email || !password || !confirmPassword) {
      setErreur('Veuillez remplir tous les champs.')
      return
    }

    if (password !== confirmPassword) {
      setErreur('Les mots de passe ne correspondent pas.')
      return
    }

    setLoading(true)

    try {
      // 2. Envoi des données d'inscription à ton backend Node.js
      // Assure-toi que ton backend attend bien les clés "email" et "password"
      const response = await axios.post(`${APP_URI}/auth/signup`, { email, password })

      if (response.data.status) {
        // 3. RÈGLE DU PROF : Connexion automatique immédiate après inscription
        // On passe les infos utilisateur et le token renvoyés par ton backend au contexte global
        login(response.data.user, response.data.token)

        // 4. Redirection automatique vers l'accueil
        navigate('/')
      } else {
        setErreur(response.data.message || "Erreur lors de l'inscription.")
      }
    } catch (err) {
      // Si le backend renvoie une erreur (ex: email déjà utilisé) ou s'il est éteint
      setErreur(err.response?.data?.message || 'Erreur de communication avec le serveur backend.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main style={{ maxWidth: '400px', margin: '4rem auto', padding: '2rem', border: '1px solid #ddd', borderRadius: '8px', backgroundColor: '#fff' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Créer un compte</h2>

      {erreur && (
        <div style={{ color: 'red', backgroundColor: '#ffe6e6', padding: '0.5rem', borderRadius: '4px', marginBottom: '1rem', textAlign: 'center' }}>
          {erreur}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Adresse Email :</label>
          <input 
            type="email" 
            style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="exemple@mail.com"
            required
          />
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Mot de passe :</label>
          <input 
            type="password" 
            style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            placeholder="Minimum 6 caractères"
            required
          />
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Confirmer le mot de passe :</label>
          <input 
            type="password" 
            style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
            value={confirmPassword} 
            onChange={(e) => setConfirmPassword(e.target.value)} 
            placeholder="Répétez votre mot de passe"
            required
          />
        </div>

        <button 
          type="submit" 
          className="ajout-panier-btn" 
          style={{ width: '100%', padding: '0.75rem', cursor: loading ? 'not-allowed' : 'pointer', fontWeight: 'bold' }}
          disabled={loading}
        >
          {loading ? 'Inscription en cours...' : "S'inscrire"}
        </button>
      </form>

      <p style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem' }}>
        Déjà un compte ? <Link to="/connexion">Connectez-vous ici</Link>
      </p>
    </main>
  )
}