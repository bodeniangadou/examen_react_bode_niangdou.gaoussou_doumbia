import React, { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { AuthContext } from '../context/AuthContext'
import { APP_URI } from '../conf.js'

export default function CommandesIncompletes() {
  const { user } = useContext(AuthContext)
  const navigate = useNavigate()

  const [commandes, setCommandes] = useState([])
  const [commandeSelectionnee, setCommandeSelectionnee] = useState(null)
  const [erreur, setErreur] = useState('')

  // Sécurité : Redirection si l'utilisateur n'est pas connecté
  useEffect(() => {
    if (!user) {
      navigate('/connexion?next=/commandes-incompletes')
    } else {
      recupererCommandesIncompletes()
    }
  }, [user, navigate])

  // Récupération des commandes en attente de paiement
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
      // Données de secours (Mock) pour tes tests si le endpoint backend n'est pas actif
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

  const handleProcederPaiement = (commandeId) => {
    navigate(`/paiement/${commandeId}`)
  }

  if (!user) return <p style={{ textAlign: 'center', marginTop: '5rem' }}>Vérification...</p>

  return (
    <main style={{ maxWidth: '800px', margin: '4rem auto', padding: '0 2rem' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Mes Commandes En Attente de Paiement</h2>

      {erreur && <div style={{ color: 'red', textAlign: 'center', marginBottom: '1rem' }}>{erreur}</div>}

      {/* VUE 1 : LISTE DES COMMANDES */}
      {!commandeSelectionnee ? (
        commandes.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#666' }}>Aucune commande abandonnée ou en attente.</p>
        ) : (
          <div style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead style={{ backgroundColor: '#f5f5f5' }}>
                <tr>
                  <th style={{ padding: '1rem' }}>N° Commande</th>
                  <th style={{ padding: '1rem' }}>Date</th>
                  <th style={{ padding: '1rem' }}>Montant</th>
                  <th style={{ padding: '1rem' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {commandes.map((cmd) => (
                  <tr key={cmd.id} style={{ borderBottom: '1px solid #eee', cursor: 'pointer' }} onClick={() => setCommandeSelectionnee(cmd)}>
                    <td style={{ padding: '1rem', color: '#0066cc', fontWeight: 'bold' }}>
                      {cmd.num || `#${cmd.id}`}
                    </td>
                    <td style={{ padding: '1rem' }}>
                      {cmd.createdAt ? new Date(cmd.createdAt).toLocaleDateString() : cmd.date}
                    </td>
                    <td style={{ padding: '1rem', fontWeight: 'bold' }}>{parseFloat(cmd.total).toLocaleString()} FCFA</td>
                    <td style={{ padding: '1rem' }}>
                      <button style={{ padding: '0.4rem 0.8rem', cursor: 'pointer', backgroundColor: '#f0f0f0', border: '1px solid #ccc', borderRadius: '4px' }}>
                        Voir détails
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      ) : (
        /* VUE 2 : DÉTAILS DE LA COMMANDE SÉLECTIONNÉE (STYLE PANIER) */
        <div style={{ border: '1px solid #ddd', padding: '2rem', borderRadius: '8px', backgroundColor: '#fafafa' }}>
          <button onClick={() => setCommandeSelectionnee(null)} style={{ marginBottom: '1.5rem', cursor: 'pointer', padding: '0.5rem 1rem' }}>
            ← Retour à la liste
          </button>
          
          <h3 style={{ marginBottom: '1rem' }}>Détails de la Commande {commandeSelectionnee.num || `#${commandeSelectionnee.id}`}</h3>
          <p style={{ color: '#666', marginBottom: '1.5rem' }}>Mode de paiement choisi : <strong>{commandeSelectionnee.mode_paiement || 'Paiement à la livraison'}</strong></p>

          {/* Tableau format panier sécurisé pour Prisma et le Mock */}
          <div style={{ backgroundColor: '#fff', border: '1px solid #eee', borderRadius: '4px', padding: '1rem', marginBottom: '1.5rem' }}>
            {(commandeSelectionnee.DetailsCommandes || []).map((item) => {
              // Redressement des clés pour accepter MySQL et les fausses données
              const nomProduit = item.produit?.nom || "Produit";
              const quantite = item.quantite || item.qte || 0;
              const prixUnitaire = item.prix || 0;

              return (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.8rem 0', borderBottom: '1px solid #eee' }}>
                  <div>
                    <h4 style={{ margin: '0 0 0.25rem 0' }}>{nomProduit}</h4>
                    <small style={{ color: '#666' }}>{prixUnitaire.toLocaleString()} FCFA x {quantite}</small>
                  </div>
                  <strong style={{ color: '#333' }}>{(prixUnitaire * quantite).toLocaleString()} FCFA</strong>
                </div>
              );
            })}
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem', fontSize: '1.3rem', color: '#d32f2f', fontWeight: 'bold' }}>
              <span>Total à régler :</span>
              <span>{parseFloat(commandeSelectionnee.total).toLocaleString()} FCFA</span>
            </div>
          </div>

          <button 
            onClick={() => handleProcederPaiement(commandeSelectionnee.id)}
            style={{ 
              width: '100%', 
              padding: '1rem', 
              fontSize: '1.1rem', 
              fontWeight: 'bold', 
              cursor: 'pointer',
              backgroundColor: '#007bff',
              color: '#fff',
              border: 'none',
              borderRadius: '4px'
            }}
          >
            Procéder au paiement 💳
          </button>
        </div>
      )}
    </main>
  )
}