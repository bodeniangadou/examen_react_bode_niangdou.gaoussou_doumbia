import React from 'react'
import axios from 'axios' 
import useSWR from 'swr' 
import {APP_URI} from '../conf.js' 
import image from "../img/products/product-1.jpg"
import Footer from './Footer'
import { produits } from "../js/stock"
import BadgeProduit from './BadgeProduit'
import { useState } from 'react'
function Home({panier, setPanier}) { 
 const [filter, setFilter] = useState({ 
    nom: '', 
    cat: 'Tout', 
    prixmin: '', 
    prixmax: '', 
  }) 
  const handleFilterChange = (e) => { 
   const { name, value } = e.target 
   setFilter({ ...filter, [name]: value }) 
} 
const produitsFiltres = produits.filter((produit) => { 
  const nomMatch = produit.nom.toLowerCase().includes(filter.nom.toLowerCase()) 
  const catMatch = filter.cat === 'Tout' || produit.categorie === filter.cat 
  const prixMinMatch =  
          filter.prixmin === '' || produit.prix >= parseFloat(filter.prixmin) 
  const prixMaxMatch = 
          filter.prixmax === '' || produit.prix <= parseFloat(filter.prixmax) 
  return nomMatch && catMatch && prixMinMatch && prixMaxMatch 
}) 
    return (
        <>
            <main>
                <section id="produits">
                    <div id="produits-liste">
                        { 



                             produitsFiltres.map(produit => (
 <BadgeProduit  
      key={produit.id}  
      produit={produit}  
      panier={panier}  
      setPanier={setPanier} 
  />                            ))
                        }
                    </div>
                    <div id="produits-boutons">
                        <a href="produits.html">Voir plus</a>
                    </div>
                </section>
                <aside id="filtre">
                    <form>
                        <div className="form-group">
                            <label htmlFor="nom">Produit:</label>
                            <input type="research" className="form-control" onChange={handleFilterChange} 
  value={filter.nom} name="nom" id="nom" placeholder="Que cherchez-vous?" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="cat">Catégorie:</label>
                            <select name="cat" id="cat" className="form-control"  onChange={handleFilterChange} 
  value={filter.cat}>
                                <option value="Tout">Toutes les catégories</option>
                                <option value="Habits/Mode">Habits/Mode</option>
                                <option value="Electronique">Appareils électroniques</option>
                                <option value="Meubles">Meubles</option>
                                <option value="Cosmétique">Produits cosmétiques</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label htmlFor="prixmin">Prix min:</label>
                            <input type="text" className="form-control" name="prixmin" onChange={handleFilterChange} 
  value={filter.prixmin} id="prixmin" placeholder="Prix min" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="prixmax">Prix max:</label>
                            <input type="text"  onChange={handleFilterChange} 
  value={filter.prixmax} className="form-control" name="prixmax" id="prixmax" placeholder="Prix max" />
                        </div>
                        <div>
                            <button className="btn btn-primary" id="btn-filter">Filtrer les produits</button>
                        </div>
                    </form>
                </aside>
            </main>
        </>
    )
}
export default Home