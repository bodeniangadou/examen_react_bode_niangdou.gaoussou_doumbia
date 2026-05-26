import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const createCommande = async (req, res) => {
  const { userId, panier, total } = req.body;

  if (!panier || panier.length === 0) {
    return res.status(200).json({ status: false, message: "Le panier est vide." });
  }

  try {
    // Génération d'un numéro de commande unique (ex: CMD-1716654...)
    const numCommande = `CMD-${Date.now()}`;

    // 🚀 Création de la commande et de ses détails en se basant sur TON schéma
    const nouvelleCommande = await prisma.commande.create({
      data: {
        num: numCommande,
        userId: Number(userId),
        total: parseFloat(total),
        status: "EN_ATTENTE",
        // 🌟 Ici on cible "DetailsCommandes" qui est le nom de la relation dans ton modèle Commande
        DetailsCommandes: {
          create: panier.map(item => ({
            produitId: Number(item.id),
            quantite: Number(item.quantite),
            prix: parseFloat(item.prix) // s'aligne sur ton champ 'prix'
          }))
        }
      },
      include: { 
        DetailsCommandes: true // Inclus les détails dans la réponse
      }
    });

    return res.status(200).json({
      status: true,
      message: "Commande créée avec succès dans MySQL !",
      commande: nouvelleCommande
    });

  } catch (error) {
    console.error("Erreur lors de la création de la commande :", error);
    return res.status(500).json({ 
      status: false, 
      message: "Erreur interne du serveur lors de la validation de la commande." 
    });
  }
};