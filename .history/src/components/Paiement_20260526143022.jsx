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
  const [chargementPage, setChargementPage] = useState(true) // 👈 État pour bloquer l'affichage le temps de vérifier la BDD
  const [methode, setMethode] = useState('Orange Money')
  const [numeroTelephone, setNumeroTelephone] = useState('')
  const [codeOTP, setCodeOTP] = useState('')
  const [erreur, setErreur] = useState('')
  const [succes, setSucces] = useState('')

  useEffect(() => {
    if (!user) {
      navigate(`/connexion?next=/paiement/${commandeId}`)
      return
    }

    // 🔒 SÉCURITÉ : Vérifier si la commande est déjà payée avant d'afficher la page
    const verifierStatutCommande = async () => {
      try {
        const token = localStorage.getItem('eshop_token')
        // On fait appel à ton API pour récupérer les détails de cette commande spécifique
        const response = await axios.get(`${APP_URI}/orders/${commandeId}`, {
          headers: { Authorization: `Bearer ${token}` }
        })

        // Si le backend dit que la commande est déjà payée, on refuse l'accès
        if (response.data.status && response.data.commande.status === 'PAYE') {
          setErreur("⚠️ Cette commande a déjà été réglée.")
          setTimeout(() => {
            navigate('/profil') // Redirection vers le profil
          }, 2500)
        } else {
          setChargementPage(false) // Tout est OK, on affiche le formulaire
        }
      } catch (err) {
        console.error("Erreur de vérification du statut :", err)
        // En cas d'erreur API, on laisse charger par défaut ou tu peux gérer un message
        setChargementPage(false)
      }
    }

    verifierStatutCommande()
  }, [user, navigate, commandeId])

  const handlePayer = async (e) => {
    e.preventDefault()
    setErreur('')
    setSucces('')
    setChargement(true)

    if ((methode === 'Orange Money' || methode === 'Moov Money' || methode === 'Wave') && !numeroTelephone) {
      setErreur('Veuillez entrer votre numéro de téléphone mobile.')
      setChargement(false)
      return
    }

    try {
      const token = localStorage.getItem('eshop_token')

      if (methode === 'Carte Bancaire') {
        if (!stripe || !elements) {
          setErreur("Stripe n'est pas encore prêt. Veuillez réessayer.")
          setChargement(false)
          return
        }

        const montantSimulation = 5000; 

        const resIntent = await axios.post(`${APP_URI}/orders/create-payment-intent`, 
          { montant: montantSimulation },
          { headers: { Authorization: `Bearer ${token}` } }
        )

        const clientSecret = resIntent.data.clientSecret

        const resultatStripe = await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card: elements.getElement(CardElement),
          },
        })

        if (resultatStripe.error) {
          throw new Error(resultatStripe.error.message)
        }

        if (resultatStripe.paymentIntent.status === 'succeeded') {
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
  if (chargementPage) return <p className="chargement" style={{ textAlign: 'center', marginTop: '5rem' }}>Vérification de la commande... 🛡️</p>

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
            <div className="champs-carte">
              <div className="form-group" style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '4px', backgroundColor: '#fff' }}>
                <strong style={{ color: '#4f46e5' }}>📌 Données de test pour la correction :</strong><br />
                • Numéro : <code style={{ backgroundColor: '#f1f5f9', padding: '2px 4px', borderRadius: '3px' }}>4242 4242 4242 4242</code><br />
                • Exp : <code style={{ backgroundColor: '#f1f5f9', padding: '2px 4px', borderRadius: '3px' }}>12/28</code><br />
                • CVC : <code style={{ backgroundColor: '#f1f5f9', padding: '2px 4px', borderRadius: '3px' }}>123</code><br />
                • Code Postal : <code style={{ backgroundColor: '#f1f5f9', padding: '2px 4px', borderRadius: '3px' }}>99999</code>
                
                <label style={{ marginBottom: '0.5rem', marginTop: '1rem', display: 'block' }}>Informations de votre carte :</label>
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

export default function Paiement() {
  return (
    <Elements stripe={stripePromise}>
      <FormulairePaiement />
    </Elements>
  )
}