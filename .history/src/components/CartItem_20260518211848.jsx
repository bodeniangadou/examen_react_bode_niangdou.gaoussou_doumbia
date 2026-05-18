import React from 'react'
import btnPlus from "../img/icons/add.png" 
import btnMoins from "../img/icons/minus.png" 
import btnDelete from "../img/icons/delete.png" 
function CartItem({panier,setPanier}) {
  return (
    <div>item</div>
//      {panier.map((item) =>  
//       <tr key={item.produit.id}> 
//         <td className="photo"> 
//            <img src={require(`../img/products/${item.produit.photo}`)}  
//               alt={item.produit.nom} /> 
//         </td> 
//         <td className="nom">{item.produit.nom}</td> 
//         <td className="prix">{item.produit.prix}</td> 
//         <td className="quantite">{item.qte}</td> 
//         <td className="total">{item.qte * item.produit.prix}</td> 
//         <td className="action"> 
//  <button className="plus-panier" onClick={()=>plusQtePanier(item.produit)}> 
//    <img src={btnPlus}/></button>              <button className="minus-panier" onClick={()=>moinQtePanier(item.produit)}> 
//     <img src={btnMoins}/></button> 
// <button className="remove-panier" onClick={()=>suppItemPanier(item.produit)}> 
// <img src={btnDelete}/></button>        </td> 
//       </tr> 
//     )} 
  )
}

export default CartItem
