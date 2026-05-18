import React from 'react'
import btnPlus from "../img/icons/add.png" 
import btnMoins from "../img/icons/minus.png" 
import btnDelete from "../img/icons/delete.png" 
import CartItem from './CartItem'

export default function Cart({ panier, setPanier }) { 
  
  const plusQtePanier = (produit) => { 
    const newPanier = panier.map((item) => { 
      if(item.produit.id === produit.id)  
        return { ...item, qte: item.qte + 1 } 
      return item 
    }) 
    setPanier(newPanier) 
  } 

  const moinQtePanier = (produit) => { 
    const newPanier = panier.map((item) => { 
      if(item.produit.id === produit.id) {
        if(item.qte > 1) return { ...item, qte: item.qte - 1 } 
      }
      return item 
    }) 
    setPanier(newPanier) 
  } 

  const suppItemPanier = (produit) => { 
    const newPanier = panier.filter( 
      (item) => item.produit.id !== produit.id 
    ) 
    setPanier(newPanier) 
  }

  const handleAlert = () => {
    alert("Une alerte !");
  };

  return (
    <main>
      <div id="panier">
        <table>
          <thead>
            <tr>
              <th className="photo">Photo</th>
              <th className="nom">Nom</th>
              <th className="prix">Prix (F CFA)</th>
              <th className="quantite">Quantité</th>
              <th className="total">Total (F CFA)</th>
              <th className="action">Action</th>
            </tr>                    
          </thead>
          <tbody> 
            {panier.map((item) => (
              /* AJOUT de la key pour éviter les bugs React et transmission des fonctions nécessaires */
              <CartItem 
                key={item.produit.id} 
                item={item} 
                plusQtePanier={plusQtePanier}
                moinQtePanier={moinQtePanier}
                suppItemPanier={suppItemPanier}
                btnPlus={btnPlus}
                btnMoins={btnMoins}
                btnDelete={btnDelete}
              />
            ))} 
          </tbody> 
          <tfoot> 
            <tr> 
              <td colSpan="2" className="grandtotal">GRAND TOTAL (FCFA)</td> 
              <td colSpan="4" className="grandtotalv"> 
                {panier.reduce( 
                  (total, item) => total + item.qte * item.produit.prix, 0 
                )} 
              </td> 
            </tr> 
          </tfoot> 
        </table>

        <div id="btns-confirmer-annuler-panier">
          {/* Ce bouton fonctionnera correctement maintenant */}
          <button onClick={handleAlert}>iii</button>
          <button id="confirmer-payer">Confirmer le panier et payer</button>
          <button id="vider-panier" onClick={() => setPanier([])}>
            Vider le panier et reprendre
          </button> 
        </div>
      </div>
    </main>
  )
}