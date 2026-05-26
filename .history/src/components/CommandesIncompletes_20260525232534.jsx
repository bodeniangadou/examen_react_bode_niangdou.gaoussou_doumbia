import React, { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { AuthContext } from '../context/AuthContext'
import { APP_URI } from '../conf.js'

export default function CommandesIncompletes() {
  const { user } = useContext(AuthContext)
  const navigate = useNavigate()

  const [commandes, setCommandes] = useState([])
  const [commandeIdOuverte, setCommandeIdOuverte] = useState(null)
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    if (!user) {
      navigate('/connexion?next=/commandes-incompletes')
    } else {
      recupererCommandesIncompletes()
    }
  }, [user, navigate])

  const recupererCommandesIncompletes = async () => {
    try {
      const token = localStorage.getItem('eshop_token')
      const response = await axios.get(`${APP_URI}/orders/incomplete`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      if (response.data.status) {
        setCommandes(response.data.commandes)
      }
    } catch (err) {
      // Mock de secours pour tes tests graphiques
      setCommandes([
        { 
          id: 1, 
          num: 'CMD-1042',
          createdAt: '2026-05-22', 
          total: 25000, 
          mode_paiement: 'Orange Money',
          DetailsCommandes: [
            { id: 1, produit: { nom: 'Tissu Basin Riche' }, quantite: 2, prix: 10000 },
            { id: 2, produit: { nom: 'Huile Capillaire Coco' }, quantite: 1, prix: 5000 }
          ]
        },
        { 
          id: 2, 
          num: 'CMD-1049',
          createdAt: '2026-05-20', 
          total: 12000, 
          mode_paiement: 'Wave',
          DetailsCommandes: [
            { id: 3, produit: { nom: 'Robe Wax Tradition' }, quantite: 1, prix: 12000 }
          ]
        }
      ])
    }
  }

  const toggleCommande = (id) => {
    setCommandeIdOuverte(commandeIdOuverte === id ? null : id)
  }

  if (!user) return <p className="chargement">Vérification...</p>

  return (
    <main className="container-commandes">
      <h2>Mes Commandes En Attente de Paiement</h2>
      <p className="description-aide">
        💡 Cliquez sur une ligne de commande pour dérouler son panier et procéder au paiement.
      </p>

      {erreur && <div className="alerte-erreur">{erreur}</div>}

      {commandes.length === 0 ? (
        <p className="panier-vide">Aucune commande abandonnée ou en attente.</p>
      ) : (
        <div className="table-responsive">
          <table className="table-commandes">
            <thead>
              <tr>
                <th>N° Commande</th>
                <th>Date</th>
                <th>Montant</th>
                <th className="text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {commandes.map((cmd) => {
                const estOuverte = commandeIdOuverte === cmd.id;
                return (
                  <React.Fragment key={cmd.id}>
                    
                    {/* Ligne principale cliquable */}
                    <tr 
                      onClick={() => toggleCommande(cmd.id)}
                      className={`ligne-principale ${estOuverte ? 'active' : ''}`}
                    >
                      <td className="cmd-num">{cmd.num || `#${cmd.id}`}</td>
                      <td>{cmd.createdAt ? new Date(cmd.createdAt).toLocaleDateString() : cmd.date}</td>
                      <td className="cmd-total">{parseFloat(cmd.total).toLocaleString()} FCFA</td>
                      <td className="text-right">
                        <button className="btn-details">
                          {estOuverte ? 'Masquer ▲' : 'Détails ▼'}
                        </button>
                      </td>
                    </tr>

                    {/* Contenu déroulant (Le Panier) */}
                    {estOuverte && (
                      <tr className="ligne-details">
                        <td colSpan="4">
                          <div className="panier-deroulant">
                            <h4>Contenu de la commande ({cmd.mode_paiement || 'Orange Money'})</h4>
                            
                            <div className="liste-articles">
                              {(cmd.DetailsCommandes || []).map((item) => (
                                <div key={item.id} className="article-item">
                                  <div>
                                    <span className="nom-produit">{item.produit?.nom || "Produit"}</span>
                                    <small className="details-calcul">
                                      ({item.prix.toLocaleString()} F x {item.quantite || item.qte})
                                    </small>
                                  </div>
                                  <strong className="prix-total-article">
                                    {((item.prix) * (item.quantite || item.qte)).toLocaleString()} FCFA
                                  </strong>
                                </div>
                              ))}
                            </div>

                            {/* Pied du panier déroulé avec bouton de paiement */}
                            <div className="panier-footer">
                              <div className="total-box">
                                <span>Total à régler : </span>
                                <strong className="montant-final">
                                  {parseFloat(cmd.total).toLocaleString()} FCFA
                                </strong>
                              </div>
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  navigate(`/paiement/${cmd.id}`);
                                }}
                                className="ajout-panier-btn" // Reprise de ta classe globale de bouton
                              >
                                Procéder au paiement 💳
                              </button>
                            </div>

                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </main>
  )
}