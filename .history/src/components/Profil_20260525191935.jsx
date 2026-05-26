import React, { useState, useContext, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { AuthContext } from '../context/AuthContext'
import { APP_URI } from '../conf.js'

export default function Profil() {
  const { user, login } = useContext(AuthContext)
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [firstname, setFirstname] = useState('')
  const [lastname, setLastname] = useState('')
  const [tel, setTel] = useState('')
  const [adresse, setAdresse] = useState('')
  const [avatar, setAvatar] = useState('') // Nouvel état pour l'avatar
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [erreur, setErreur] = useState('')
  const [messageSucces, setMessageSucces] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!user) {
      navigate('/connexion?next=/profil')
    } else {
      setUsername(user.username || '')
      setFirstname(user.firstname || '')
      setLastname(user.lastname || '')
      setTel(user.tel || '')
      setAdresse(user.Adresse || '') 
      setAvatar(user.avatar || '') // Récupération de l'avatar depuis la base
      setEmail(user.email || '')
    }
  }, [user, navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErreur('')
    setMessageSucces('')
    setLoading(true)

    try {
      const response = await axios.put(`${APP_URI}/auth/profil/${user.id}`, { 
        username, 
        firstname,
        lastname,
        tel,
        adresse,
        avatar, // Envoi de l'avatar au backend
        password 
      })

      if (response.data.status) {
        setMessageSucces('Profil mis à jour avec succès !')
        const currentToken = localStorage.getItem('eshop_token') || 'token_session_secure'
        login(response.data.user, currentToken) 
        setPassword('') 
      } else {
        setErreur(response.data.message || 'Impossible de mettre à jour le profil.')
      }
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur lors de la mise à jour.')
    } finally {
      setLoading(false)
    }
  }

  if (!user) return <p style={{ textAlign: 'center', marginTop: '5rem' }}>Accès refusé. Redirection...</p>

  return (
    <main style={{ maxWidth: '500px', margin: '2rem auto', padding: '2rem', border: '1px solid #ddd', borderRadius: '8px', backgroundColor: '#fff' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>Mon Compte Client</h2>
      
      {/* Affichage de la photo de profil si elle existe en base de données */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
        <img 
          src={avatar || 'https://placeholder.co/150'} 
          alt="Avatar" 
          style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #ccc' }} 
        />
      </div>
      
      {erreur && <div style={{ color: 'red', backgroundColor: '#ffe6e6', padding: '0.5rem', borderRadius: '4px', marginBottom: '1rem', textAlign: 'center' }}>{erreur}</div>}
      {messageSucces && <div style={{ color: 'green', backgroundColor: '#e6ffe6', padding: '0.5rem', borderRadius: '4px', marginBottom: '1rem', textAlign: 'center' }}>{messageSucces}</div>}

      <form onSubmit={handleSubmit}>
        {/* Lien de l'avatar */}
        <div style={{ marginBottom: '1rem' }}>
          {/* <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Lien de la photo de profil (URL) :</label> */}
          <input 
            type="text" 
            style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }} 
            value={avatar} 
            onChange={(e) => setAvatar(e.target.value)} 
            placeholder="https://lien-de-mon-image.com/photo.jpg"
          />
        </div>

        {/* Email */}
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Adresse Email :</label>
          <input type="email" style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', backgroundColor: '#f5f5f5', cursor: 'not-allowed' }} value={email} disabled />
        </div>

        {/* Pseudo */}
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Nom d'utilisateur (Pseudo) :</label>
          <input type="text" style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }} value={username} onChange={(e) => setUsername(e.target.value)} />
        </div>

        {/* Prénom et Nom */}
        <div style={{ marginBottom: '1rem', display: 'flex', gap: '1rem' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Prénom :</label>
            <input type="text" style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }} value={firstname} onChange={(e) => setFirstname(e.target.value)} />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Nom :</label>
            <input type="text" style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }} value={lastname} onChange={(e) => setLastname(e.target.value)} />
          </div>
        </div>

        {/* Téléphone */}
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Téléphone :</label>
          <input type="text" style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }} value={tel} onChange={(e) => setTel(e.target.value)} />
        </div>

        {/* Adresse */}
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Adresse de livraison :</label>
          <textarea rows="2" style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }} value={adresse} onChange={(e) => setAdresse(e.target.value)} />
        </div>

        {/* Mot de passe */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Nouveau mot de passe (Optionnel) :</label>
          <input type="password" style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Laisser vide pour ne pas changer" />
        </div>

        <button type="submit" className="ajout-panier-btn" style={{ width: '100%', padding: '0.75rem', cursor: loading ? 'not-allowed' : 'pointer', fontWeight: 'bold' }} disabled={loading}>
          {loading ? 'Sauvegarde...' : 'Sauvegarder les modifications'}
        </button>
      </form>
    </main>
  )
}