import React, { useContext } from 'react' // 1. On ajoute useContext ici
import { Link, NavLink } from 'react-router-dom' 
import { AuthContext } from '../context/AuthContext' // 2. On importe le contexte

import useimage from "../img/user.png"

export default function Header({ panier }) { 
  // 3. On extrait l'utilisateur connecté depuis la mémoire globale
  const { user } = useContext(AuthContext)

  const panierQte = panier.reduce( 
    (nbr, item) => nbr + item.qte, 0 
  ) 

  function userMenuToggle(event) {
    const menu = document.querySelector('.menu')
    event.preventDefault()
    menu.classList.toggle('active')
  } 

  return (
    <div>
      <header>
        <div id="header-top">
          <div id="logo-nom">
            <img src={require("../img/icons/ico-eshop-s.png")} alt="Logo de eshop"/>
            <h1>Shopez en toute sécurité !</h1>
          </div>
          <div id="user-nav">
            <div id="user">
              <div className="profile" onClick={userMenuToggle}>
                {/* 4. On affiche dynamiquement le nom de l'utilisateur connecté ou "Invité" */}
                <h3>
                  {user ? (user.username || user.nom) : 'Invité'}
                  <br />
                  <span>{user ? 'Connecté' : 'Non connecté'}</span>
                </h3>
                <div className="imgBx">
                  <img src={useimage} alt="User profile" />
                </div>
              </div>
              <div className="menu">
                <ul>
                  {/* 5. Si NON connecté : on affiche Connexion et Inscription */}
                  {!user && (
                    <>
                      <li><NavLink to="/connexion"><ion-icon name="log-in-outline"></ion-icon>Connexion</NavLink></li>
                      <li><NavLink to="/inscription"><ion-icon name="person-add-outline"></ion-icon>Inscription</NavLink></li>
                    </>
                  )}

                  {/* 6. Si CONNECTÉ : on affiche le Profil, les Commandes et la Déconnexion */}
                  {user && (
                    <>
                      <li><NavLink to="/profil"><ion-icon name="person-outline"></ion-icon>Mon Profil</NavLink></li>
                      <li><NavLink to="/commandes"><ion-icon name="cart-outline"></ion-icon>Mes commandes</NavLink></li>
                      {/* Correction du lien : on utilise /deconnexion configuré dans App.jsx au lieu du vieux fichier .html */}
                      <li><NavLink to="/deconnexion"><ion-icon name="log-out-outline"></ion-icon>Déconnexion</NavLink></li>
                    </>
                  )}
                </ul>
              </div>
            </div>
            <nav>
              <ul>
                <li><NavLink to="/" className={({isActive}) => (isActive ? 'active' : '')}>Accueil</NavLink></li> 
                <li><NavLink to="/panier">Panier (<span id="nav-panier">{ panierQte }</span>)</NavLink></li> 
                <li><NavLink to="/contact">Contact</NavLink></li>                        
              </ul>
            </nav>
          </div>
        </div>
        <div id="header-banniere">
          <div id="banniere_promo">
            -20% <br />
            Faites le plein du panier &#129321;
          </div>
          <div id="banniere_bouton">
            <marquee>
              Livraison partout au Mali. Satisfait ou remboursé sur 3 jours !
            </marquee>
            {/* Remplacement du vieux lien html par un lien React ou vers l'accueil */}
            <Link to="/" className="bouton_rouge">Voir les produits <img src="img/icons/fleche.png" alt="" /></Link>
          </div>
        </div>
      </header>
    </div>
  )
}