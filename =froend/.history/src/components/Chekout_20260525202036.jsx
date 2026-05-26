import React, { useState, useContext, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { AuthContext } from '../context/AuthContext'
import { APP_URI } from '../conf.js'

export default function Checkout({ panier, setPanier }) {
  const { user } = useContext(AuthContext)
  const navigate = useNavigate()
console.log("Contenu réel de mon panier :", panier)
  // États pour la livraison et le paiement
  const [adresseLivraison, setAdresseLivraison] = useState('')
  const [telephone, setTelephone] = useState('')
  const [modePaiement, setModePaiement] = useState('Orange Money')
  const [erreur, setErreur] = useState('')
  const [succes, setSucces] = useState('')

  // 1. Protection de la route : aligné sur ton schéma Prisma (Adresse et tel)
  useEffect(() => {
    if (!user) {
      navigate('/connexion?next=/checkout')
    } else {
      setAdresseLivraison(user.Adresse || '')
      setTelephone(user.tel || '')
    }
  }, [user, navigate])

  // Calculs pour le récapitulatif de la commande
  // 🛡️ Sécurisation des calculs avec conversion forcée pour éviter le NaN
  // 1. Calculs corrigés en ciblant "item.produit.prix" 🎯
  const totalArticles = panier.reduce((acc, item) => acc + Number(item.qte || 0), 0)
  const totalPrix = panier.reduce((acc, item) => {
    // On va chercher le prix à l'intérieur du sous-objet produit
    const prix = parseFloat(item.produit?.prix || 0)
    const quantite = Number(item.qte || 0)
    return acc + (prix * quantite)
  }, 0)

  const handleValiderCommande = async (e) => {
    e.preventDefault()
    setErreur('')
    setSucces('')

    if (panier.length === 0) {
      setErreur('Votre panier est vide. Impossible de passer une commande.')
      return
    }

    if (!adresseLivraison || !telephone) {
      setErreur('Veuillez renseigner vos informations de livraison et de contact.')
      return
    }

    try {
      const token = localStorage.getItem('eshop_token')
      
      // 2. Formatage des données pour Prisma en lisant dans "item.produit" 🚀
      const dataCommande = {
        userId: Number(user.id),
        total: totalPrix,
        panier: panier.map(item => ({
          id: Number(item.produit?.id), // l'ID est dans produit
          quantite: Number(item.qte),
          prix: parseFloat(item.produit?.prix || 0) // le prix est dans produit
        }))
      }

      const response = await axios.post(
        `${APP_URI}/orders/create`, 
        dataCommande,
        { headers: { Authorization: `Bearer ${token}` } }
      )

      if (response.data.status) {
        setSucces('🎉 Commande enregistrée avec succès dans MySQL !')
        setPanier([]) // Vide le panier
        setTimeout(() => {
          navigate('/') 
        }, 3000)
      } else {
        setErreur(response.data.message || 'Erreur lors de la validation.')
      }
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur lors de la création de la commande sur le serveur.')
    }
  }
  const handleValiderCommande = async (e) => {
    e.preventDefault()
    setErreur('')
    setSucces('')

    if (panier.length === 0) {
      setErreur('Votre panier est vide. Impossible de passer une commande.')
      return
    }

    if (!adresseLivraison || !telephone) {
      setErreur('Veuillez renseigner vos informations de livraison et de contact.')
      return
    }

    try {
      const token = localStorage.getItem('eshop_token')
      
      // 🚀 Formatage des données envoyé au backend, super propre pour Prisma
    const dataCommande = {
        userId: Number(user.id),
        total: totalPrix,
        panier: panier.map(item => ({
          id: Number(item.id),          
          quantite: Number(item.qte || item.quantite || 1), // Sécurité si qte est vide
          prix: parseFloat(item.prix || 0)
        }))
      }

      // Envoi de la requête vers ton routeur de commandes
      const response = await axios.post(
        `${APP_URI}/orders/create`, 
        dataCommande,
        { headers: { Authorization: `Bearer ${token}` } }
      )

      if (response.data.status) {
        setSucces('🎉 Commande enregistrée avec succès dans MySQL !')
        setPanier([]) // On vide le panier après le succès
        setTimeout(() => {
          navigate('/') // Redirection vers l'accueil ou historique
        }, 3000)
      } else {
        setErreur(response.data.message || 'Erreur lors de la validation.')
      }
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur lors de la création de la commande sur le serveur.')
    }
  }

  if (!user) return <p style={{ textAlign: 'center', marginTop: '5rem' }}>Vérification de l'authentification...</p>

  return (
    <main style={{ maxWidth: '1000px', margin: '3rem auto', padding: '0 2rem' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Confirmation de votre commande</h2>

      {erreur && <div style={{ color: 'red', backgroundColor: '#ffe6e6', padding: '0.8rem', borderRadius: '4px', marginBottom: '1.5rem', textAlign: 'center' }}>{erreur}</div>}
      {succes && <div style={{ color: 'green', backgroundColor: '#e6ffe6', padding: '0.8rem', borderRadius: '4px', marginBottom: '1.5rem', textAlign: 'center' }}>{succes}</div>}

      {/* Conteneur principal en Flexbox (Gauche / Droite demandé par le TP) */}
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        
        {/* COLONNE GAUCHE : Informations de livraison */}
        <div style={{ flex: '1', minWidth: '300px', padding: '1.5rem', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h3 style={{ borderBottom: '1px solid #eee', paddingBottom: '0.5rem', marginBottom: '1rem' }}>1. Informations de livraison</h3>
          <form onSubmit={handleValiderCommande}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Adresse complète de livraison :</label>
              <textarea 
                rows="4"
                style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
                value={adresseLivraison}
                onChange={(e) => setAdresseLivraison(e.target.value)}
                placeholder="Ex: Niamakoro, près du marché, Bamako, Mali"
              />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Numéro de téléphone pour la livraison :</label>
              <input 
                type="tel"
                style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
                value={telephone}
                onChange={(e) => setTelephone(e.target.value)}
                placeholder="Ex: +223 70 00 00 00"
              />
            </div>
          </form>
        </div>

        {/* COLONNE DROITE : Paiement et Récapitulatif */}
        <div style={{ flex: '1', minWidth: '300px', padding: '1.5rem', border: '1px solid #ddd', borderRadius: '8px', backgroundColor: '#fafafa' }}>
          <h3 style={{ borderBottom: '1px solid #eee', paddingBottom: '0.5rem', marginBottom: '1rem' }}>2. Mode de paiement &amp; Récapitulatif</h3>
          
          {/* Choix du paiement */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Choisir le mode de paiement :</label>
            <select 
              style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', backgroundColor: '#fff' }}
              value={modePaiement}
              onChange={(e) => setModePaiement(e.target.value)}
            >
              <option value="Orange Money">Orange Money</option>
              <option value="Moov Money">Moov Money</option>
              <option value="Wave">Wave</option>
              <option value="Paiement à la livraison">Paiement à la livraison</option>
            </select>
          </div>

          {/* Tableau Récapitulatif */}
          <div style={{ border: '1px solid #eee', borderRadius: '4px', padding: '1rem', backgroundColor: '#fff', marginBottom: '1.5rem' }}>
            <p style={{ display: 'flex', justifyContent: 'space-between', margin: '0.5rem 0' }}>
              <span>Nombre total de produits :</span>
              <strong>{totalArticles}</strong>
            </p>
            <p style={{ display: 'flex', justifyContent: 'space-between', margin: '0.5rem 0', fontSize: '1.2rem', color: '#d32f2f' }}>
              <span>Total à payer :</span>
              <strong>{totalPrix.toLocaleString()} FCFA</strong>
            </p>
          </div>

          <button 
            onClick={handleValiderCommande}
            style={{ 
              width: '100%', 
              padding: '1rem', 
              fontSize: '1rem', 
              fontWeight: 'bold', 
              cursor: 'pointer',
              backgroundColor: '#28a745',
              color: '#fff',
              border: 'none',
              borderRadius: '4px'
            }}
          >
            Confirmer et commander
          </button>
        </div>

      </div>
    </main>
  )
}