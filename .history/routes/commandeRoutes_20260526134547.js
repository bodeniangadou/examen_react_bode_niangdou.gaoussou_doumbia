import { Router } from 'express';
import { createCommande, getCommandesIncompletes } from '../controllers/commandeController.js';
import Stripe from 'stripe';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// Initialisation de Stripe avec la clé de test
const stripe = new Stripe('sk_test_51P1K23FvX98zQ98zK8qN5W6eX3rT7yU1iO2p4s5dB6f7g8h9j0kL1mN2oP3qR4s5tU');

// Routes existantes
router.post('/orders/create', createCommande);
router.get('/orders/incomplete', getCommandesIncompletes);

// ROUTE 1 : Demander à Stripe de préparer le paiement (Payment Intent)
router.post('/orders/create-payment-intent', async (req, res) => {
  const { montant } = req.body;

  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(montant * 100), // Stripe calcule en centimes
      currency: 'xof', // Devise FCFA pour l'Afrique de l'Ouest
      payment_method_types: ['card'],
    });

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

// ROUTE 2 : Mettre à jour le statut dans MySQL (Prisma) après le succès du paiement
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
      message: `La commande #${commandeId} a été enregistrée comme PAYÉE via ${modePaiement || 'Carte Bancaire'} !`
    });
  } catch (error) {
    console.error("Erreur MySQL Prisma :", error.message);
    res.status(500).json({ 
      status: false, 
      message: "Erreur lors de la mise à jour du statut dans MySQL." 
    });
  }
});

export default router;