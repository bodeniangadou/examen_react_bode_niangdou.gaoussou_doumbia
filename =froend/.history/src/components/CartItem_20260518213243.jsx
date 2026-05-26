import React from 'react'
import btnPlus from "../img/icons/add.png" 
import btnMoins from "../img/icons/minus.png" 
import btnDelete from "../img/icons/delete.png" 
function CartItem({panier,setPanier}) {
  return (
    <table>
  <tr>
                            <th className="photo">Photo</th>
                            <th className="nom">Nom</th>
                            <th className="prix">Prix (F CFA)</th>
                            <th className="quantite">Quantité</th>
                            <th className="total">Total (F CFA)</th>
                            <th className="action">Action</th>
    </tr>
    <tr> 
      <td colSpan="2" className="grandtotal">GRAND TOTAL (FCFA)</td> 
      <td colSpan="4" className="grandtotalv"> 
        {panier.reduce( 
          (total, item) => total + item.qte * item.produit.prix, 0 
        )} 
      </td> 
    </tr> 
 </table>   
  )
}

export default CartItem
