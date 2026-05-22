import React, { useState } from 'react'
import btnPlus from "../img/icons/add.png" 
import btnMoins from "../img/icons/minus.png" 
import { useNavigate } from 'react-router-dom'
import btnDelete from "../img/icons/delete.png" 
import CartItem from './CartItem'
export default function Cart({panier, setPanier}) { 
    const navigate = useNavigate(); 
    const plusQtePanier = (produit) => { 
    const newPanier = panier.map((item) => { 
      if(item.produit.id===produit.id)  
        return {...item, qte: item.qte+1} 
      return item 
    }) 
    setPanier(newPanier) 
  } 
  const moinQtePanier = (produit) => { 
    const newPanier = panier.map((item) => { 
      if(item.produit.id===produit.id)  
        if(item.qte>1) return {...item, qte: item.qte-1} 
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
const[name,setName]=useState("")
const [age,setAge]=useState("")  
  return (
    <main>
            <div id="panier">
              <input type="text"  value={name} onChange={(e)=>setName(e.target.value)}/>
              <input type="text" value={name} onChange={(e)=>setName(e.target.value)} />
                <table>
                    <thead>
<tr>
                            <th className="photo">Photo</th>
                            <th className="nom">Nom</th>
                            <th className="prix">Prix (F CFA)</th>
                            <th className="quantite">Quantité</th>
                            <th className="total">Total (F CFA)</th>
                            <th className="action">Action</th>
    </tr>                    </thead>
                      <tbody> 
    {panier.map((item) =>  
     <CartItem item={item} panier={panier} setPanier={setPanier}/>
    )} 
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
                    
                    <button id="confirmer-payer" onClick={() => navigate('/checkout')}>Confirmer le panier et payer</button>
 <button 
  id="vider-panier" 
  onClick={() => {
    const confirmer = window.confirm("Voulez-vous vraiment vider tout votre panier ?");
    if (confirmer) {
      setPanier([]);
    }
    else{
        alert("Votre panier n'a pas été vidé !")
    }
  }}
>
  Vider le panier et reprendre
</button>   </div>
            </div>
        </main>
  )
}