import React, { useState, useEffect, useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { AuthContext } from '../context/AuthContext'
import { APP_URI } from '../conf.js'

export default function Paiement() {
  const { commandeId } = useParams()
  const { user } = useContext(AuthContext)
  const navigate = useNavigate()

  const [chargement, setChargement] = useState(false)
  const [methode, setMethode] = useState('Orange Money')
  const [numero, setNumero] = useState('')
  const [erreur, setErreur] = useState('')
  const [succes, setSucces] = useState('')

  useEffect(() => {
    if (!user) {
      navigate(`/connexion?next=/paiement/${commandeId}`)
    }
  }, [user, navigate, commandeId])

  const validerPaiement = async (e) => {
    e.preventDefault()
    if (!numero) return setErreur('Veuillez renseigner les informations demandées.')
    
    setChargement(true)
    setErreur('')

    try {
      const token = localStorage.getItem('eshop_token')
      const response = await axios.put(`${APP_URI}/orders/pay/${commandeId}`, 
        { modePaiement: methode, numero },
        { headers: { Authorization: `Bearer ${token}` } }
      )

      if (response.data.status) {
        setSucces(`🎉 Paiement validé avec succès via ${methode} !`);
        setTimeout(() => navigate('/profile'), 3000)
      } else {
        setErreur(response.data.message)
      }
    } catch (err) {
      setErreur('Impossible de joindre la passerelle de paiement.')
    } finally {
      setChargement(false)
    }
  }

  if (!user) return <p className="chargement">Vérification...</p>

  return (
    <main className="container-paiement">
      <h2>Paiement de la Commande #{commandeId}</h2>
      
      {erreur && <div className="alerte-erreur">{erreur}</div>}
      {succes && <div className="alerte-succes">{succes}</div>}

      <form onSubmit={validerPaiement} className="form-paiement">
        <div className="form-group">
          <label>Mode de règlement :</label>
          <select value={methode} onChange={(e) => setMethode(e.target.value)}>
            <option value="Orange Money">Orange Money 🇲🇱</option>
            <option value="Wave">Wave 🌊</option>
            <option value="Moov Money">Moov Money 🇲🇱</option>
            <option value="Carte Bancaire">Carte Bancaire (Stripe)</option>
          </select>
        </div>

        <div className="form-group">
          <label>Numéro de compte / Téléphone :</label>
          <input 
            type="text" 
            placeholder="Ex: 70000000" 
            value={numero} 
            onChange={(e) => setNumero(e.target.value)} 
          />
        </div>

        <button type="submit" className="ajout-panier-btn" disabled={chargement}>
          {chargement ? 'Traitement...' : 'Confirmer le paiement'}
        </button>
      </form>
    </main>
  )
}