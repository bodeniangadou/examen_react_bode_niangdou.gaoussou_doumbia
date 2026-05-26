import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const createCommande = async (req, res) => {
  const { userId, panier, total } = req.body;

  if (!panier || panier.length === 0) {
    return res.status(200).json({ status: false, message: "Le panier est vide." });
  }

  try {
    const numCommande = `CMD-${Date.now()}`;

    const nouvelleCommande = await prisma.commande.create({
      data: {
        num: numCommande,
        userId: Number(userId),
        total: parseFloat(total),
        status: "EN_ATTENTE",
        DetailsCommandes: {
          create: panier.map(item => {
            // 🛡️ Sécurité maximale : on cherche l'ID et le prix là où ils peuvent être
            const pId = Number(item.id || item.produitId || item.produit?.id);
            const pPrix = parseFloat(item.prix || item.produit?.prix || 0);
            const pQte = Number(item.quantite || item.qte || 1);

            return {
              produitId: pId,
              quantite: pQte,
              prix: pPrix
            };
          })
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

  } catch (error) { catch (error) {
    console.error("Erreur lors de la création de la commande :", error);
    return res.status(500).json({ 
      status: false, 
      message: "Erreur interne du serveur lors de la création de la commande." 
    });
  }
};