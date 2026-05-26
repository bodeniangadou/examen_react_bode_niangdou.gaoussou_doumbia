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
    if (e) e.preventDefault() // Évite le rechargement de page si c'est un formulaire
    setErreur('')
    setMessageSucces('')

    if (!email || !reponseSecrete || !newPassword) {
      setErreur('Veuillez remplir tous les champs.')
      return
    }

    try {
      // 🚀 C'est ici qu'on appelle le serveur
      const response = await axios.post(`${APP_URI}/auth/forgot-password`, {
        email,
        reponseSecrete,
        newPassword
      })

      if (response.data.status) {
        setMessageSucces('Votre mot de passe a été réinitialisé avec succès !')
        setTimeout(() => {
          navigate('/connexion')
        }, 3000)
      } else {
        setErreur(response.data.message || 'Informations incorrectes.')
      }
    } catch (err) {
      // 🕵️‍♂️ Cet espion va afficher la VRAIE cause technique sur ton écran
      console.error("Erreur complète :", err);
      
      const messageTechnique = err.response 
        ? `Erreur ${err.response.status} : ${JSON.stringify(err.response.data)}` 
        : `Problème réseau ou URL introuvable (${err.message})`;

      setErreur(messageTechnique);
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

      {/* Remplacement du <form> par une <div> pour éviter que l'événement submit natif ne bloque la requête */}
      <div>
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

        {/* Clic direct branché sur handleSubmit */}
        <button 
          onClick={handleSubmit} 
          className="ajout-panier-btn" 
          style={{ width: '100%', padding: '0.75rem', cursor: 'pointer', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', fontWeight: 'bold' }}
        >
          Réinitialiser le mot de passe
        </button>
      </div>

      <p style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem' }}>
        <Link to="/connexion">Retour à la connexion</Link>
      </p>
    </main>
  )
}