import React from 'react'
import image from "../img/products/product-1.jpg"
import Footer from './Footer'
function Home(){
    let produits = [
    {
        'id': 1,
        'nom': 'Appareil photo Canon', 
        'categorie': 'Electronique', 
        'prix': 35000, 
        'photo': 'product-1.jpg',
        'description': 'L\'appareil photo Canon... Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis, nostrum ipsum ea iusto porro quae dolore est cumque minima voluptas assumenda modi ex inventore repellendus! Quae nobis eius at nostrum!'
    },
    {
        'id': 2,
        'nom': 'Pollo bleu', 
        'categorie': 'Habits-Mode', 
        'prix': 10000, 
        'photo': 'product-2.jpg',
        'description': 'Le pollo bleu... Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis, nostrum ipsum ea iusto porro quae dolore est cumque minima voluptas assumenda modi ex inventore repellendus! Quae nobis eius at nostrum!'
    },
    {
        'id': 3,
        'nom': 'Lampe de lit', 
        'categorie': 'Meuble', 
        'prix': 25000, 
        'photo': 'product-3.jpg',
        'description': 'La lampe de lit... Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis, nostrum ipsum ea iusto porro quae dolore est cumque minima voluptas assumenda modi ex inventore repellendus! Quae nobis eius at nostrum!'
    },
    {
        'id': 4,
        'nom': 'Basket Nike', 
        'categorie': 'Habits-Mode', 
        'prix': 15000, 
        'photo': 'product-4.jpg',
        'description': 'Le basket nike... Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis, nostrum ipsum ea iusto porro quae dolore est cumque minima voluptas assumenda modi ex inventore repellendus! Quae nobis eius at nostrum!'
    },
    {
        'id': 5,
        'nom': 'Drone civil', 
        'categorie': 'Electronique', 
        'prix': 50000, 
        'photo': 'product-5.jpg',
        'description': 'Le drone civil... Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis, nostrum ipsum ea iusto porro quae dolore est cumque minima voluptas assumenda modi ex inventore repellendus! Quae nobis eius at nostrum!'
    },
    {
        'id': 6,
        'nom': 'Smart watch', 
        'categorie': 'Electronique', 
        'prix': 30000, 
        'photo': 'product-6.jpg',
        'description': 'Le smart watch... Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis, nostrum ipsum ea iusto porro quae dolore est cumque minima voluptas assumenda modi ex inventore repellendus! Quae nobis eius at nostrum!'
    },
    {
        'id': 7,
        'nom': 'Chemise noire', 
        'categorie': 'Habits-Mode', 
        'prix': 6000, 
        'photo': 'product-7.jpg',
        'description': 'La chemise noire... Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis, nostrum ipsum ea iusto porro quae dolore est cumque minima voluptas assumenda modi ex inventore repellendus! Quae nobis eius at nostrum!'
    },
    {
        'id': 8,
        'nom': 'Crème Curology', 
        'categorie': 'Cosmétique', 
        'prix': 13500, 
        'photo': 'product-8.jpg',
        'description': 'La crème Curology... Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis, nostrum ipsum ea iusto porro quae dolore est cumque minima voluptas assumenda modi ex inventore repellendus! Quae nobis eius at nostrum!'
    },
    {
        'id': 9,
        'nom': 'Fauteille de bureu', 
        'categorie': 'Meuble', 
        'prix': 75000, 
        'photo': 'product-9.jpg',
        'description': 'Le fauteille... Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis, nostrum ipsum ea iusto porro quae dolore est cumque minima voluptas assumenda modi ex inventore repellendus! Quae nobis eius at nostrum!'
    }
]
    return(
     <>
        <main>
            <section id="produits">
                <div id="produits-liste">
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
                    <div className="produit-badge">
                        <div className="produit-image">
                            <img src="img/products/product-2.jpg" alt="Pollo bleu" />
                        </div>
                        <div className="produit-details">
                            <h2>Pollo bleu</h2>
                            <h3>3500 F</h3>
                        </div>
                        <div className="produit-bouton">
                            <button className="ajout-panier-btn" id="2">+Panier</button>
                            <button className="details-btn" id="2">Détails</button>
                        </div>
                    </div>
                    <div className="produit-badge">
                        <div className="produit-image">
                            <img src="img/products/product-3.jpg" alt="Lampe de lit" />
                        </div>
                        <div className="produit-details">
                            <h2>Lampe de lit</h2>
                            <h3>12000 F</h3>
                        </div>
                        <div className="produit-bouton">
                            <button className="ajout-panier-btn" id="3">+Panier</button>
                            <button className="details-btn" id="3">Détails</button>
                        </div>
                    </div>
                    <div className="produit-badge">
                        <div className="produit-image">
                            <img src="img/products/product-4.jpg" alt="Basket Nike" />
                        </div>
                        <div className="produit-details">
                            <h2>Basket Nike</h2>
                            <h3>21000 F</h3>
                        </div>
                        <div className="produit-bouton">
                            <button className="ajout-panier-btn" id="4">+Panier</button>
                            <button className="details-btn" id="4">Détails</button>
                        </div>
                    </div>
                    <div className="produit-badge">
                        <div className="produit-image">
                            <img src="img/products/product-5.jpg" alt="Drone civil" />
                        </div>
                        <div className="produit-details">
                            <h2>Drone civil</h2>
                            <h3>60000 F</h3>
                        </div>
                        <div className="produit-bouton">
                            <button className="ajout-panier-btn" id="5">+Panier</button>
                            <button className="details-btn" id="5">Détails</button>
                        </div>
                    </div>
                    <div className="produit-badge">
                        <div className="produit-image">
                            <img src="img/products/product-6.jpg" alt="Smart watch" />
                        </div>
                        <div className="produit-details">
                            <h2>Smart watch</h2>
                            <h3>15000 F</h3>
                        </div>
                        <div className="produit-bouton">
                            <button className="ajout-panier-btn" id="6">+Panier</button>
                            <button className="details-btn" id="6">Détails</button>
                        </div>
                    </div>
                    <div className="produit-badge">
                        <div className="produit-image">
                            <img src="img/products/product-7.jpg" alt="Chemise noire" />
                        </div>
                        <div className="produit-details">
                            <h2>Chemise noire</h2>
                            <h3>6000 F</h3>
                        </div>
                        <div className="produit-bouton">
                            <button className="ajout-panier-btn" id="7">+Panier</button>
                            <button className="details-btn" id="7">Détails</button>
                        </div>
                    </div>
                    <div className="produit-badge">
                        <div className="produit-image">
                            <img src="img/products/product-8.jpg" alt="Crème Curology" />
                        </div>
                        <div className="produit-details">
                            <h2>Crème Curology</h2>
                            <h3>13500 F</h3>
                        </div>
                        <div className="produit-bouton">
                            <button className="ajout-panier-btn" id="8">+Panier</button>
                            <button className="details-btn" id="8">Détails</button>
                        </div>
                    </div>
                    <div className="produit-badge">
                        <div className="produit-image">
                            <img src="img/products/product-9.jpg" alt="Fauteille de bureu" />
                        </div>
                        <div className="produit-details">
                            <h2>Fauteille de bureu</h2>
                            <h3>75000 F</h3>
                        </div>
                        <div className="produit-bouton">
                            <button className="ajout-panier-btn" id="9">+Panier</button>
                            <button className="details-btn" id="9">Détails</button>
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