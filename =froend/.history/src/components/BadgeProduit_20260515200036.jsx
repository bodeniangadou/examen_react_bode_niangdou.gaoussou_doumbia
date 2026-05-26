import React from 'react'

export default function BadgeProduit() {
  return (
    <div>
      <div className="produit-badge">
                        <div className="produit-image">
                            <img src={image}
alt="image appareil" />
                        </div>
                        <div className="produit-details">
                            <h2>Appareil photo Canon</h2>
                            <h3>35000 F</h3>
                        </div>
                        <div className="produit-bouton">
                            <button className="ajout-panier-btn" id="1">+Panier</button>
                            <button className="details-btn" id="1">Détails</button>
                        </div>
                    </div>
    </div>
  )
}
