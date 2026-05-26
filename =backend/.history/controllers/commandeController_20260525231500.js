import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const createCommande = async (req, res) => {
  const { userId, panier, total } = req.body;

  if (!panier || panier.length === 0) {
    return res.status(200).json({ status: false, message: "Le panier est vide." });
  }

  try {
    const numCommande = `CMD-${Date.now()}`;

    // 🌟 Insertion synchronisée avec TON schéma Prisma
    const nouvelleCommande = await prisma.commande.create({
      data: {
        num: numCommande,
        userId: Number(userId),
        total: parseFloat(total),
        status: "EN_ATTENTE",
        // Correspond exactement à la relation 'DetailsCommandes' de ton modèle Commande
        DetailsCommandes: {
          create: panier.map(item => ({
            produitId: Number(item.id),
            quantite: Number(item.quantite),
            prix: parseFloat(item.prix)
          }))
        }
      },
      include: { 
        DetailsCommandes: true 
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
      message: "Erreur interne du serveur lors de la création de la commande." 
    });
  }
};
export const getCommandesIncompletes = async (req, res) => {
  try {
    // On récupère toutes les commandes qui ont le statut EN_ATTENTE
    const commandes = await prisma.commande.findMany({
      where: {
        status: "EN_ATTENTE"
      },
      include: {
        DetailsCommandes: {
          include: {
            produit: true // Pour récupérer le nom, le prix et la photo du produit
          }
        }
      },
      orderBy: {
        createdAt: 'desc' // Les plus récentes en premier
      }
    });

    return res.status(200).json({
      status: true,
      commandes: commandes
    });

  } catch (error) {
    console.error("Erreur lors de la récupération des commandes :", error);
    return res.status(500).json({ 
      status: false, 
      message: "Erreur interne du serveur." 
    });
  }
};