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
  const [numeroTelephone, setNumeroTelephone] = useState('')
  const [codeOTP, setCodeOTP] = useState('')
  const [numeroCarte, setNumeroCarte] = useState('')
  const [erreur, setErreur] = useState('')
  const [succes, setSucces] = useState('')

  useEffect(() => {
    if (!user) {
      navigate(`/connexion?next=/paiement/${commandeId}`)
    }
  }, [user, navigate, commandeId])

  const handlePayer = async (e) => {
    e.preventDefault()
    setErreur('')
    setSucces('')
    setChargement(true)

    // Petite validation simple selon le mode choisi
    if ((methode === 'Orange Money' || methode === 'Moov Money' || methode === 'Wave') && !numeroTelephone) {
      setErreur('Veuillez entrer votre numéro de téléphone mobile.')
      setChargement(false)
      return
    }

    try {
      const token = localStorage.getItem('eshop_token')
      const details = methode === 'Carte Bancaire' ? { numeroCarte } : { numeroTelephone, codeOTP }

      const response = await axios.put(
        `${APP_URI}/orders/pay/${commandeId}`,
        { modePaiement: methode, detailsPaiement: details },
        { headers: { Authorization: `Bearer ${token}` } }
      )

      if (response.data.status) {
        setSucces(`🎉 ${response.data.message}`)
        setTimeout(() => {
          navigate('/profil') // Redirection vers son profil ou historique après succès
        }, 3500)
      } else {
        setErreur(response.data.message || 'Le paiement a échoué.')
      }
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur de connexion avec le serveur de paiement.')
    } finally {
      setChargement(false)
    }
  }

  if (!user) return <p className="chargement">Vérification de session...</p>

  return (
    <main className="container-paiement">
      <h2>Finalisation du Paiement</h2>
      <p className="cmd-reference">Règlement de la commande N° #{commandeId}</p>

      {erreur && <div className="alerte-erreur">{erreur}</div>}
      {succes && <div className="alerte-succes">{succes}</div>}

      <div className="paiement-wrapper">
        {/* Choix du mode de paiement */}
        <div className="choix-methode">
          <label>Sélectionnez votre moyen de paiement :</label>
          <select value={methode} onChange={(e) => setMethode(e.target.value)}>
            <option value="Orange Money">Orange Money 🇲🇱</option>
            <option value="Moov Money">Moov Money 🇲🇱</option>
            <option value="Wave">Wave 🌊</option>
            <option value="Carte Bancaire">Carte Bancaire (Stripe/Visa)</option>
          </select>
        </div>

        {/* Formulaire dynamique selon la méthode */}
        <form onSubmit={handlePayer} className="form-paiement">
          
          {methode !== 'Carte Bancaire' ? (
            /* Interface Paiement Mobile (OM, Moov, Wave) */
            <div className="champs-mobiles">
              <div className="form-group">
                <label>Numéro de téléphone {methode} :</label>
                <input 
                  type="tel" 
                  placeholder="Ex: 70000000" 
                  value={numeroTelephone}
                  onChange={(e) => setNumeroTelephone(e.target.value)}
                />
              </div>
              {methode === 'Orange Money' && (
                <div className="form-group">
                  <label>Code OTP (Composez le #144#7# pour l'obtenir) :</label>
                  <input 
                    type="password" 
                    placeholder="Ex: 123456" 
                    value={codeOTP}
                    onChange={(e) => setCodeOTP(e.target.value)}
                  />
                </div>
              )}
            </div>
          ) : (
            /* Interface Carte Bancaire */
            <div className="champs-carte">
              <div className="form-group">
                <label>Numéro de carte bancaire :</label>
                <input 
                  type="text" 
                  placeholder="4242 4242 4242 4242" 
                  value={numeroCarte}
                  onChange={(e) => setNumeroCarte(e.target.value)}
                />
              </div>
            </div>
          )}

          <button 
            type="submit" 
            className="ajout-panier-btn" // Utilise ta classe de bouton principale
            disabled={chargement}
          >
            {chargement ? 'Traitement en cours... ⏳' : `Confirmer le paiement de la commande`}
          </button>
        </form>
      </div>
    </main>
  )
}