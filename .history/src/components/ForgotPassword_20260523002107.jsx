import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import { APP_URI } from '../conf.js'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [reponseSecrete, setReponseSecrete] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [messageSucces, setMessageSucces] = useState('')
  const [erreur, setErreur] = useState('')

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErreur('')
    setMessageSucces('')

    if (!email || !reponseSecrete || !newPassword) {
      setErreur('Veuillez remplir tous les champs.')
      return
    }

    try {
      // Envoi de la demande de réinitialisation au backend
      const response = await axios.post(`${APP_URI}/auth/forgot-password`, {
        email,
        reponseSecrete,
        newPassword
      })

      if (response.data.status) {
        setMessageSucces('Votre mot de passe a été réinitialisé avec succès !')
        // Redirection vers la page de connexion après 3 secondes
        setTimeout(() => {
          navigate('/connexion')
        }, 3000)
      } else {
        setErreur(response.data.message || 'Informations incorrectes.')
      }
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur lors de la communication avec le serveur.')
    }
  }

  return (
    <main style={{ maxWidth: '400px', margin: '4rem auto', padding: '2rem', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Mot de passe oublié</h2>
      <p style={{ fontSize: '0.9rem', color: '#666', textAlign: 'center', marginBottom: '1.5rem' }}>
        Répondez à votre question de sécurité pour configurer un nouveau mot de passe.
      </p>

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
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Votre Adresse Email :</label>
          <input 
            type="email" 
            style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="exemple@mail.com"
          />
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Question : Quel est le nom de votre premier animal de compagnie ?</label>
          <input 
            type="text" 
            style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
            value={reponseSecrete} 
            onChange={(e) => setReponseSecrete(e.target.value)} 
            placeholder="Votre réponse secrète"
          />
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Nouveau mot de passe :</label>
          <input 
            type="password" 
            style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
            value={newPassword} 
            onChange={(e) => setNewPassword(e.target.value)} 
            placeholder="Votre nouveau mot de passe"
          />
        </div>

        <button type="submit" className="ajout-panier-btn" style={{ width: '100%', padding: '0.75rem', cursor: 'pointer' }}>
          Réinitialiser le mot de passe
        </button>
      </form>

      <p style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem' }}>
        <Link to="/connexion">Retour à la connexion</Link>
      </p>
    </main>
  )
}