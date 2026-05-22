import React from 'react' 
import { Link, useParams } from 'react-router-dom' 
// b. On supprime l'importation de ../js/stock et on ajoute axios et useSWR
import axios from 'axios' 
import useSWR from 'swr' 
import { APP_URI } from '../conf.js' 

function DetailsProduit({ panier, setPanier }) { 
  const { id } = useParams() 

  // c. Définition de la fonction getProduit demandée par l'énoncé
  const getProduit = async () => { 
    try {
      const response = await axios.get(`${APP_URI}/produits/${id}`) 
      const { data } = response.data 
      return data 
    } catch (error) {
      // Si le produit n'existe pas ou erreur serveur, on retourne null pour la 404
      return null
    }
  } 

  // Chargement des données avec useSWR
  const { data, error } = useSWR(`produit-${id}`, getProduit) 

  // Logique d'ajout au panier d'origine (conservée à l'identique !)
  const addToPanier = () => { 
    const produitInPanier = panier.find((item) => item.produit.id === produit.id) 
    if (produitInPanier) { 
      const panierSansProduit = panier.filter((item) => item.produit.id !== produit.id) 
      const newPanier = [...panierSansProduit, { produit, qte: produitInPanier.qte + 1 }] 
      setPanier(newPanier) 
    } else { 
      const newPanier = [...panier, { produit, qte: 1 }] 
      setPanier(newPanier) 
    } 
  } 

  // Affichages pendant le chargement ou en cas d'erreur
  if (error) return <div style={{ textAlign: 'center', padding: '2rem', color: 'red' }}>Erreur de chargement.</div> 
  if (data === undefined) return <div style={{ textAlign: 'center', padding: '2rem' }}>Chargement du produit en cours...</div> 

  // Gestion de la page 404 pour les produits inexistants
  if (data === null) {
    return (
      <main style={{ textAlign: 'center', padding: '4rem 2rem' }}>
        <h2>404 - Produit introuvable</h2>
        <p style={{ margin: '1.5rem 0', color: '#666' }}>Désolé, ce produit n'existe pas dans notre base de données.</p>
        <Link className="like-btn" to='/'>Retour à l'accueil</Link>
      </main>
    )
  }

  // Assignation de la variable produit demandée
  const produit = data 

  return ( 
    <main> 
      <div id="details-photo"> 
        {/* On gère l'affichage dynamique de la photo sans faire planter webpack */}
        <img 
          src={produit.photo ? (produit.photo.startsWith('http') ? produit.photo : `/img/products/${produit.photo}`) : '/img/products/placeholder.jpg'} 
          alt={produit.nom} 
        /> 
      </div> 
      <div id="details-droite"> 
        <div id="details-nom-cat-prix"> 
          <div id="details-nom-cat"> 
            <h2>{produit.nom}</h2> 
            <span>{produit.categorie}</span> 
          </div> 
          <div id="details-prix"> 
            {/* parseFloat gère le type Decimal envoyé par MySQL */}
            <span>{parseFloat(produit.prix).toLocaleString()}</span> FCFA 
          </div> 
        </div> 
        <div id="details-description"> 
          {produit.description} 
        </div> 
        <div id="details-boutons"> 
          <Link className="like-btn" to='/'>Retour</Link> 
          <button className="like-btn">Liker</button> 
          <button className="ajout-panier-btn" onClick={addToPanier}>+Panier</button> 
        </div> 
      </div> 
    </main> 
  ) 
} 

export default DetailsProduit