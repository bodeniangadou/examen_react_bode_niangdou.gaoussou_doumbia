import React from 'react'
import { Link } from "react-router-dom" 

export default function BadgeProduit({produit, panier, setPanier}) { 

    
  return (
      <div className="produit-badge">
                        <div className="produit-image">
                            <img src={require(`../img/products/${produit.photo}`)} alt={produit.nom} />
                        </div>
                        <div className="produit-details">
                            <h2>{produit.nom}</h2>
                            <h3>{produit.prix} F</h3>
                        </div>
                        <div className="produit-bouton">
                            <button className="ajout-panier-btn" id="1">+Panier</button>
<Link to={`/details/${produit.id}`} className="details-btn">Détails</Link> 
                        </div>
    </div>
  )
}
