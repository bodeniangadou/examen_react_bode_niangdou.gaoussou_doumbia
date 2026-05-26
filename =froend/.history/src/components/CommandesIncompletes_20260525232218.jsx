import React, { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { AuthContext } from '../context/AuthContext'
import { APP_URI } from '../conf.js'

export default function CommandesIncompletes() {
  const { user } = useContext(AuthContext)
  const navigate = useNavigate()

  const [commandes, setCommandes] = useState([])
  const [commandeIdOuverte, setCommandeIdOuverte] = useState(null) // Stocke l'ID de la commande cliquée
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
      // Données de secours (Mock) pour le test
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

  // Fonction pour ouvrir/fermer les détails d'une ligne
  const toggleCommande = (id) => {
    if (commandeIdOuverte === id) {
      setCommandeIdOuverte(null) // Re-ferme si on clique sur la même
    } else {
      setCommandeIdOuverte(id) // Ouvre la commande cliquée
    }
  }

  if (!user) return <p style={{ textAlign: 'center', marginTop: '5rem' }}>Vérification...</p>

  return (
    <main style={{ maxWidth: '900px', margin: '4rem auto', padding: '0 2rem' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>Mes Commandes En Attente de Paiement</h2>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '2rem' }}>
        💡 Cliquez sur une ligne de commande pour dérouler son panier et procéder au paiement.
      </p>

      {erreur && <div style={{ color: 'red', textAlign: 'center', marginBottom: '1rem' }}>{erreur}</div>}

      {commandes.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#666' }}>Aucune commande abandonnée ou en attente.</p>
      ) : (
        <div style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden', backgroundColor: '#fff' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ backgroundColor: '#f5f5f5', borderBottom: '2px solid #ddd' }}>
              <tr>
                <th style={{ padding: '1rem' }}>N° Commande</th>
                <th style={{ padding: '1rem' }}>Date</th>
                <th style={{ padding: '1rem' }}>Montant</th>
                <th style={{ padding: '1rem', textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {commandes.map((cmd) => {
                const estOuverte = commandeIdOuverte === cmd.id;
                return (
                  <React.Fragment key={cmd.id}>
                    {/* LIGNE PRINCIPALE DU TABLEAU */}
                    <tr 
                      onClick={() => toggleCommande(cmd.id)}
                      style={{ 
                        borderBottom: estOuverte ? 'none' : '1px solid #eee', 
                        cursor: 'pointer',
                        backgroundColor: estOuverte ? '#f9fbfd' : 'transparent',
                        transition: 'background-color 0.2s'
                      }}
                    >
                      <td style={{ padding: '1.2rem 1rem', color: '#0066cc', fontWeight: 'bold' }}>
                        {cmd.num || `#${cmd.id}`}
                      </td>
                      <td style={{ padding: '1.2rem 1rem' }}>
                        {cmd.createdAt ? new Date(cmd.createdAt).toLocaleDateString() : cmd.date}
                      </td>
                      <td style={{ padding: '1.2rem 1rem', fontWeight: 'bold' }}>
                        {parseFloat(cmd.total).toLocaleString()} FCFA
                      </td>
                      <td style={{ padding: '1.2rem 1rem', textAlign: 'right' }}>
                        <button style={{ padding: '0.4rem 0.8rem', cursor: 'pointer', backgroundColor: '#fff', border: '1px solid #ccc', borderRadius: '4px', fontWeight: '500' }}>
                          {estOuverte ? 'Masquer ▲' : 'Détails ▼'}
                        </button>
                      </td>
                    </tr>

                    {/* SOUS-LIGNE DÉROULANTE (LE PANIER AFFICHÉ ICI) */}
                    {estOuverte && (
                      <tr style={{ backgroundColor: '#f9fbfd' }}>
                        <td colSpan="4" style={{ padding: '0 2rem 1.5rem 2rem', borderBottom: '1px solid #eee' }}>
                          <div style={{ border: '1px solid #e0e0e0', borderRadius: '6px', padding: '1.2rem', backgroundColor: '#fff' }}>
                            <h4 style={{ margin: '0 0 1rem 0', color: '#555', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>
                              Contenu de la commande ({cmd.mode_paiement || 'Orange Money'})
                            </h4>
                            
                            {/* Format Panier */}
                            {(cmd.DetailsCommandes || []).map((item) => (
                              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px dotted #eee' }}>
                                <div>
                                  <span style={{ fontWeight: '500' }}>{item.produit?.nom || "Produit"}</span>
                                  <small style={{ color: '#777', marginLeft: '1rem' }}>
                                    ({item.prix.toLocaleString()} F x {item.quantite || item.qte})
                                  </small>
                                </div>
                                <strong style={{ color: '#333' }}>
                                  {((item.prix) * (item.quantite || item.qte)).toLocaleString()} FCFA
                                </strong>
                              </div>
                            ))}

                            {/* Bouton de paiement directement intégré sous le panier */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid #eee' }}>
                              <div>
                                <span style={{ color: '#777' }}>Total à régler : </span>
                                <strong style={{ fontSize: '1.3rem', color: '#d32f2f', marginLeft: '0.5rem' }}>
                                  {parseFloat(cmd.total).toLocaleString()} FCFA
                                </strong>
                              </div>
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation(); // Évite de fermer la ligne au clic sur le bouton
                                  navigate(`/paiement/${cmd.id}`);
                                }}
                                style={{ 
                                  padding: '0.7rem 1.5rem', 
                                  fontSize: '1rem', 
                                  fontWeight: 'bold', 
                                  cursor: 'pointer',
                                  backgroundColor: '#007bff',
                                  color: '#fff',
                                  border: 'none',
                                  borderRadius: '4px',
                                  boxShadow: '0 2px 4px rgba(0,123,255,0.2)'
                                }}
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