import React, { useState, useContext, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { AuthContext } from '../context/AuthContext'
import { APP_URI } from '../conf.js'

export default function Profil() {
  const { user, login } = useContext(AuthContext)
  const navigate = useNavigate()

  // Déclaration des états pour le formulaire (préremplis avec les infos du user s'il existe)
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [adresse, setAdresse] = useState('')
  const [password, setPassword] = useState('')
  const [erreur, setErreur] = useState('')
  const [messageSucces, setMessageSucces] = useState('')

  // Sécurité : Si le client force l'URL du profil sans être connecté, on le vire vers la connexion
  useEffect(() => {
    if (!user) {
      navigate('/connexion?next=/profil')
    } else {
      setUsername(user.username || user.nom || '')
      setEmail(user.email || '')
      setAdresse(user.adresse_livraison || '')
    }
  }, [user, navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErreur('')
    setMessageSucces('')

    try {
      // Récupération du token stocké pour s'authentifier auprès du backend
      const token = localStorage.getItem('eshop_token')

      const response = await axios.put(
        `${APP_URI}/auth/profile`, 
        { username, adresse, password }, // On envoie les infos modifiées
        { headers: { Authorization: `Bearer ${token}` } } // Sécurisation de la requête
      )

      if (response.data.status) {
        setMessageSucces('Profil mis à jour avec succès !')
        // On met à jour la mémoire globale (AuthContext) avec les nouvelles infos renvoyées par le serveur
        login(response.data.user, token) 
        setPassword('') // On vide le champ mot de passe par sécurité
      } else {
        setErreur(response.data.message || 'Impossible de mettre à jour le profil.')
      }
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur lors de la mise à jour sur le serveur.')
    }
  }

  // Petit écran d'attente le temps de la redirection si non connecté
  if (!user) return <p style={{ textAlign: 'center', marginTop: '5rem' }}>Accès refusé. Redirection...</p>

  return (
    <main style={{ maxWidth: '500px', margin: '4rem auto', padding: '2rem', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Mon Compte Client</h2>
      
      {erreur && (
        <div style={{ color: 'red', backgroundColor: '#ffe6e6', padding: '0.5rem', borderRadius: '4px', marginBottom: '1rem', textAlign: 'center' }}>
          {erreur}
        </div>
      )}

      {messageSucces && (
        <div style={{ color: 'green', backgroundColor: '#e6ffe6', padding: '0.5rem', borderRadius: '4px', marginBottom: '1rem', textAlign: 'center' }}>
          {messageSucces}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* Champ Email - Souvent bloqué en modification car c'est l'identifiant unique */}
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Adresse Email (Non modifiable) :</label>
          <input 
            type="email" 
            style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', backgroundColor: '#f5f5f5', cursor: 'not-allowed' }}
            value={email}
            disabled
          />
        </div>

        {/* Édition du Username */}
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Nom d'utilisateur :</label>
          <input 
            type="text" 
            style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
          />
        </div>

        {/* Édition de l'adresse de livraison par défaut */}
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Adresse de livraison par défaut :</label>
          <textarea 
            rows="3"
            style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', fontFamily: 'sans-serif' }}
            value={adresse} 
            onChange={(e) => setAdresse(e.target.value)}
            placeholder="Ex: Badalabougou, Rue 14, Porte 25, Bamako"
          />
        </div>

        {/* Modification optionnelle du mot de passe */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Nouveau mot de passe (Laissez vide pour ne pas changer) :</label>
          <input 
            type="password" 
            style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            placeholder="Entrez un nouveau mot de passe"
          />
        </div>

        <button type="submit" className="ajout-panier-btn" style={{ width: '100%', padding: '0.75rem', cursor: 'pointer' }}>
          Sauvegarder les modifications
        </button>
      </form>
    </main>
  )
}