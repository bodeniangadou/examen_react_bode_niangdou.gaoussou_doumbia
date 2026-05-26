import React, { useState, useEffect, useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { AuthContext } from '../context/AuthContext'
import { APP_URI } from '../conf.js'

// 1. Importations des outils officiels Stripe
import { loadStripe } from '@stripe/stripe-js'
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js'

// Chargement de la clé publique de test
const stripePromise = loadStripe('pk_test_51TbJWKPmC8ABhObl0bYEcixnLHqYAmaCfsFydiVqKdDKsPtWY9wzpY6pxOeL8Rem9UwUvkKIFwXoP1uGvkCzRZBQ00yRgGz27C');
// Le composant formulaire qui contient la logique
function FormulairePaiement() {
  const { commandeId } = useParams()
  const { user } = useContext(AuthContext)
  const navigate = useNavigate()

  // Les hooks de Stripe pour valider la carte bancaire
  const stripe = useStripe()
  const elements = useElements()

  const [chargement, setChargement] = useState(false)
  const [methode, setMethode] = useState('Orange Money')
  const [numeroTelephone, setNumeroTelephone] = useState('')
  const [codeOTP, setCodeOTP] = useState('')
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

    // 1. Validation de base pour les modes mobiles
    if ((methode === 'Orange Money' || methode === 'Moov Money' || methode === 'Wave') && !numeroTelephone) {
      setErreur('Veuillez entrer votre numéro de téléphone mobile.')
      setChargement(false)
      return
    }

    try {
      const token = localStorage.getItem('eshop_token')

      // CAS A : L'UTILISATEUR PAIE PAR CARTE BANCAIRE (STRIPE REEL)
      if (methode === 'Carte Bancaire') {
        if (!stripe || !elements) {
          setErreur("Stripe n'est pas encore prêt. Veuillez réessayer.")
          setChargement(false)
          return
        }

        // On va d'abord chercher le montant fictif de test (ex: 5000 FCFA) pour initialiser Stripe
        // Dans un vrai projet, ton backend calculerait le prix total directement depuis la BDD
        const montantSimulation = 5000; 

        // Étape 1 : On demande l'intention de paiement au backend
        const resIntent = await axios.post(`${APP_URI}/orders/create-payment-intent`, 
          { montant: montantSimulation },
          { headers: { Authorization: `Bearer ${token}` } }
        )

        const clientSecret = resIntent.data.clientSecret

        // Étape 2 : On envoie la carte directement et de façon sécurisée à Stripe
        const resultatStripe = await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card: elements.getElement(CardElement),
          },
        })

        if (resultatStripe.error) {
          throw new Error(resultatStripe.error.message)
        }

        // Si le paiement Stripe est un succès complet (status sceeded)
        if (resultatStripe.paymentIntent.status === 'succeeded') {
          // On appelle notre route PUT pour passer la commande à PAYE dans MySQL
          const response = await axios.put(`${APP_URI}/orders/pay/${commandeId}`,
            { modePaiement: 'Carte Bancaire (Stripe)' },
            { headers: { Authorization: `Bearer ${token}` } }
          )

          if (response.data.status) {
            setSucces(`🎉 Paiement par Carte validé avec succès !`)
            setTimeout(() => navigate('/profil'), 3000)
          }
        }
      } 
      
      // CAS B : L'UTILISATEUR CHOISIT UN MODE MOBILE (OM, MOOV, WAVE SIMULÉ)
      else {
        const details = { numeroTelephone, codeOTP }
        const response = await axios.put(
          `${APP_URI}/orders/pay/${commandeId}`,
          { modePaiement: methode, detailsPaiement: details },
          { headers: { Authorization: `Bearer ${token}` } }
        )

        if (response.data.status) {
          setSucces(`🎉 ${response.data.message}`)
          setTimeout(() => navigate('/profil'), 3000)
        } else {
          setErreur(response.data.message || 'Le paiement a échoué.')
        }
      }

    } catch (err) {
      setErreur(err.message || err.response?.data?.message || 'Erreur lors de la communication avec la passerelle.');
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
        <div className="choix-methode">
          <label>Sélectionnez votre moyen de paiement :</label>
          <select value={methode} onChange={(e) => setMethode(e.target.value)}>
            <option value="Orange Money">Orange Money 🇲🇱</option>
            <option value="Moov Money">Moov Money 🇲🇱</option>
            <option value="Wave">Wave </option>
            <option value="Carte Bancaire">Stripe/Visa</option>
          </select>
        </div>

        <form onSubmit={handlePayer} className="form-paiement">
          
          {methode !== 'Carte Bancaire' ? (
            /* Interface Mobile Locale */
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
            /* VRAIE INTERFACE SECURISEE STRIPE CARD ELEMENT */
            <div className="champs-carte">
              <div className="form-group" style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '4px', backgroundColor: '#fff' }}>
               import React, { useState, useEffect, useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { AuthContext } from '../context/AuthContext'
import { APP_URI } from '../conf.js'

// 1. Importations des outils officiels Stripe
import { loadStripe } from '@stripe/stripe-js'
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js'

// Chargement de la clé publique de test
const stripePromise = loadStripe('pk_test_51TbJWKPmC8ABhObl0bYEcixnLHqYAmaCfsFydiVqKdDKsPtWY9wzpY6pxOeL8Rem9UwUvkKIFwXoP1uGvkCzRZBQ00yRgGz27C');
// Le composant formulaire qui contient la logique
function FormulairePaiement() {
  const { commandeId } = useParams()
  const { user } = useContext(AuthContext)
  const navigate = useNavigate()

  // Les hooks de Stripe pour valider la carte bancaire
  const stripe = useStripe()
  const elements = useElements()

  const [chargement, setChargement] = useState(false)
  const [methode, setMethode] = useState('Orange Money')
  const [numeroTelephone, setNumeroTelephone] = useState('')
  const [codeOTP, setCodeOTP] = useState('')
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

    // 1. Validation de base pour les modes mobiles
    if ((methode === 'Orange Money' || methode === 'Moov Money' || methode === 'Wave') && !numeroTelephone) {
      setErreur('Veuillez entrer votre numéro de téléphone mobile.')
      setChargement(false)
      return
    }

    try {
      const token = localStorage.getItem('eshop_token')

      // CAS A : L'UTILISATEUR PAIE PAR CARTE BANCAIRE (STRIPE REEL)
      if (methode === 'Carte Bancaire') {
        if (!stripe || !elements) {
          setErreur("Stripe n'est pas encore prêt. Veuillez réessayer.")
          setChargement(false)
          return
        }

        // On va d'abord chercher le montant fictif de test (ex: 5000 FCFA) pour initialiser Stripe
        // Dans un vrai projet, ton backend calculerait le prix total directement depuis la BDD
        const montantSimulation = 5000; 

        // Étape 1 : On demande l'intention de paiement au backend
        const resIntent = await axios.post(`${APP_URI}/orders/create-payment-intent`, 
          { montant: montantSimulation },
          { headers: { Authorization: `Bearer ${token}` } }
        )

        const clientSecret = resIntent.data.clientSecret

        // Étape 2 : On envoie la carte directement et de façon sécurisée à Stripe
        const resultatStripe = await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card: elements.getElement(CardElement),
          },
        })

        if (resultatStripe.error) {
          throw new Error(resultatStripe.error.message)
        }

        // Si le paiement Stripe est un succès complet (status sceeded)
        if (resultatStripe.paymentIntent.status === 'succeeded') {
          // On appelle notre route PUT pour passer la commande à PAYE dans MySQL
          const response = await axios.put(`${APP_URI}/orders/pay/${commandeId}`,
            { modePaiement: 'Carte Bancaire (Stripe)' },
            { headers: { Authorization: `Bearer ${token}` } }
          )

          if (response.data.status) {
            setSucces(`🎉 Paiement par Carte validé avec succès !`)
            setTimeout(() => navigate('/profil'), 3000)
          }
        }
      } 
      
      // CAS B : L'UTILISATEUR CHOISIT UN MODE MOBILE (OM, MOOV, WAVE SIMULÉ)
      else {
        const details = { numeroTelephone, codeOTP }
        const response = await axios.put(
          `${APP_URI}/orders/pay/${commandeId}`,
          { modePaiement: methode, detailsPaiement: details },
          { headers: { Authorization: `Bearer ${token}` } }
        )

        if (response.data.status) {
          setSucces(`🎉 ${response.data.message}`)
          setTimeout(() => navigate('/profil'), 3000)
        } else {
          setErreur(response.data.message || 'Le paiement a échoué.')
        }
      }

    } catch (err) {
      setErreur(err.message || err.response?.data?.message || 'Erreur lors de la communication avec la passerelle.');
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
        <div className="choix-methode">
          <label>Sélectionnez votre moyen de paiement :</label>
          <select value={methode} onChange={(e) => setMethode(e.target.value)}>
            <option value="Orange Money">Orange Money 🇲🇱</option>
            <option value="Moov Money">Moov Money 🇲🇱</option>
            <option value="Wave">Wave </option>
            <option value="Carte Bancaire">Stripe/Visa</option>
          </select>
        </div>

        <form onSubmit={handlePayer} className="form-paiement">
          
          {methode !== 'Carte Bancaire' ? (
            /* Interface Mobile Locale */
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
            /* VRAIE INTERFACE SECURISEE STRIPE CARD ELEMENT */
            <div className="champs-carte">
              <div className="form-group" style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '4px', backgroundColor: '#fff' }}>
               <strong>📌 Données de test pour la correction :</strong><br />
                • Numéro : <code style={{ backgroundColor: '#fff', padding: '2px 4px', borderRadius: '3px' }}>4242 4242 4242 4242</code><br />
                • Exp : <code style={{ backgroundColor: '#fff', padding: '2px 4px', borderRadius: '3px' }}>12/28</code> (ou toute date future)<br />
                • CVC : <code style={{ backgroundColor: '#fff', padding: '2px 4px', borderRadius: '3px' }}>123</code><br />
                • Code Postal : <code style={{ backgroundColor: '#fff', padding: '2px 4px', borderRadius: '3px' }}>99999</code>
                <label style={{ marginBottom: '0.5rem', display: 'block' }}>Informations de votre carte :</label>
                <CardElement 
                  options={{
                    style: {
                      base: {
                        fontSize: '16px',
                        color: '#424770',
                        '::placeholder': { color: '#aab7c4' },
                      },
                      invalid: { color: '#9e2146' },
                    },
                  }}
                />
              </div>
            </div>
          )}

          <button 
            type="submit" 
            className="ajout-panier-btn" 
            disabled={chargement}
          >
            {chargement ? 'Traitement en cours... ' : `Confirmer le paiement de la commande`}
          </button>
        </form>
      </div>
    </main>
  )
}

// 2. Le composant d'export principal enveloppé dans la barrière de sécurité Elements de Stripe
export default function Paiement() {
  return (
    <Elements stripe={stripePromise}>
      <FormulairePaiement />
    </Elements>
  )
}
                <label style={{ marginBottom: '0.5rem', display: 'block' }}>Informations de votre carte :</label>
                <CardElement 
                  options={{
                    style: {
                      base: {
                        fontSize: '16px',
                        color: '#424770',
                        '::placeholder': { color: '#aab7c4' },
                      },
                      invalid: { color: '#9e2146' },
                    },
                  }}
                />
              </div>
            </div>
          )}

          <button 
            type="submit" 
            className="ajout-panier-btn" 
            disabled={chargement}
          >
            {chargement ? 'Traitement en cours... ' : `Confirmer le paiement de la commande`}
          </button>
        </form>
      </div>
    </main>
  )
}

// 2. Le composant d'export principal enveloppé dans la barrière de sécurité Elements de Stripe
export default function Paiement() {
  return (
    <Elements stripe={stripePromise}>
      <FormulairePaiement />
    </Elements>
  )
}