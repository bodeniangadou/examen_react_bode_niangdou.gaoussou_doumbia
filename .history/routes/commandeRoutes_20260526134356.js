import { Router } from 'express';
import { createCommande, getCommandesIncompletes } from '../controllers/commandeController.js';
import Stripe from 'stripe';
const router = Router();

// C'est cette route que ton Axios appelle avec /orders/create
router.post('/orders/create', createCommande);
router.get('/orders/incomplete', getCommandesIncompletes);
router.put('/orders/pay/:commandeId', validerPaiementCommande);
router.post('/orders/create-payment-intent', async (req, res) => {
  const { montant } = req.body; // React va nous envoyer le montant total en FCFA

  try {
    // Stripe calcule en centimes, donc on multiplie les FCFA par 100
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(montant * 100),
      currency: 'xof', // Devise FCFA pour l'Afrique de l'Ouest
      payment_method_types: ['card'],
    });

    // On renvoie le jeton secret généré par Stripe à notre frontend React
    res.json({
      status: true,
      clientSecret: paymentIntent.client_secret
    });

  } catch (error) {
    console.error("Erreur Stripe:", error.message);
    res.status(500).json({
      status: false,
      message: "Impossible d'initialiser le paiement avec Stripe."
    });
  }
});

// ROUTE 2 : Mettre à jour le statut dans MySQL (Prisma) après le succès
router.put('/orders/pay/:commandeId', async (req, res) => {
  const { commandeId } = req.params;
  const { modePaiement } = req.body;

  try {
    // On change le statut de la commande en "PAYE" dans MySQL
    await prisma.commande.update({
      where: { id: Number(commandeId) },
      data: { status: "PAYE" }
    });

    res.json({
      status: true,
      message: `La commande #${commandeId} a été enregistrée comme PAYÉE via ${modePaiement} !`
    });
  } catch (error) {
    res.status(500).json({ 
      status: false, 
      message: "Erreur lors de la mise à jour du statut dans MySQL." 
    });
  }
});
export default router;