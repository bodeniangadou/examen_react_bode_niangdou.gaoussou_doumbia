import React from 'react'
import image from "../img/products/product-1.jpg"
import Footer from './Footer'
import {produits} from "../js/stock"
function Home(){
    
    return(
     <>
        <main>
            <section id="produits">
                <div id="produits-liste">
                    {produits.map(produit)=>(
                        
                    )}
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
                <div id="produits-boutons">
                    <a href="produits.html">Voir plus</a>
                </div>
            </section>
            <aside id="filtre">
                <form>
                    <div className="form-group">
                        <label htmlFor="nom">Produit:</label>
                        <input type="research" className="form-control" name="nom" id="nom" placeholder="Que cherchez-vous?" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="cat">Categorie:</label>
                        <select name="cat" id="cat" className="form-control">
                            <option value="Tout">Toutes les catégories</option>
                            <option value="Habits/Mode">Habits/Mode</option>
                            <option value="Electronique">Appareils électroniques</option>
                            <option value="Meuble">Meubles</option>
                            <option value="Cosmétique">Produits cosmétiques</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label htmlFor="prixmin">Prix min:</label>
                        <input type="text" className="form-control" name="prixmin" id="prixmin" placeholder="Prix min"  />
                    </div>
                    <div className="form-group">
                        <label htmlFor="prixmax">Prix max:</label>
                        <input type="text" className="form-control" name="prixmax" id="prixmax" placeholder="Prix max" />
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