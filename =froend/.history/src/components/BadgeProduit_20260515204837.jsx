import React from 'react'

export default function BadgeProduit({produit}) {
    
  return (
      <div className="produit-badge">
                        <div className="produit-image">
                            <img src=''
                            {/* <img src={require("../img/products/{produit.photo}")} alt={produit.nom} /> */}
                        </div>
                        <div className="produit-details">
                            <h2>{produit.nom}</h2>
                            <h3>{produit.prix} F</h3>
                        </div>
                        <div className="produit-bouton">
                            <button className="ajout-panier-btn" id="1">+Panier</button>
                            <button className="details-btn" id="1">Détails</button>
                        </div>
    </div>
  )
}
