import React, { useState } from 'react'
import axios from 'axios' 
import useSWR from 'swr' 
import { APP_URI } from '../conf.js' 
import Footer from './Footer'
import BadgeProduit from './BadgeProduit'

// a. Définition de la fonction fetcher demandée par le prof
const getProduits = async () => {
  const response = await axios.get(`${APP_URI}/produits`)
  const { data } = response.data 
  return data 
}

function Home({ panier, setPanier }) { 
  const [filter, setFilter] = useState({ 
    nom: '', 
    cat: 'Tout', 
    prixmin: '', 
    prixmax: '', 
  })

  // b. Fetch des produits via useSWR depuis le backend
  const { data, error } = useSWR('produits', getProduits)

  const handleFilterChange = (e) => { 
    const { name, value } = e.target 
    setFilter({ ...filter, [name]: value }) 
  }

  // c. Gestion des états de chargement et d'erreur
  if (error) return <div style={{ textAlign: 'center', padding: '2rem', color: 'red' }}>Erreur de connexion au serveur backend.</div>
  if (!data) return <div style={{ textAlign: 'center', padding: '2rem' }}>Chargement des produits en cours...</div>

  // Remplacement de l'ancien tableau statique par les données MySQL
  const produits = data

  // La logique de filtrage s'applique désormais de manière fluide sur les données de la base
  const produitsFiltres = produits.filter((produit) => { 
    const nomMatch = produit.nom.toLowerCase().includes(filter.nom.toLowerCase()) 
    const catMatch = filter.cat === 'Tout' || produit.categorie === filter.cat 
    const prixMinMatch = filter.prixmin === '' || parseFloat(produit.prix) >= parseFloat(filter.prixmin) 
    const prixMaxMatch = filter.prixmax === '' || parseFloat(produit.prix) <= parseFloat(filter.prixmax) 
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
                /> 
              ))
            }
          </div>
          <div id="produits-boutons">
            <a href="produits.html">Voir plus</a>
          </div>
        </section>
        
        <aside id="filtre">
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label htmlFor="nom">Produit:</label>
              <input type="search" className="form-control" onChange={handleFilterChange} 
                value={filter.nom} name="nom" id="nom" placeholder="Que cherchez-vous?" />
            </div>
            <div className="form-group">
              <label htmlFor="cat">Catégorie:</label>
              <select name="cat" id="cat" className="form-control" onChange={handleFilterChange} 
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
              <input type="text" onChange={handleFilterChange} 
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