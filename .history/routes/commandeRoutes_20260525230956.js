import { Router } from 'express';
import { createCommande } from '../controllers/commandeController.js'; 
// (Vérifie bien que le chemin vers ton contrôleur de commande est le bon)

const router = Router();

// C'est cette route que ton Axios appelle avec /orders/create
router.post('/orders/create', createCommande);
router.get('/orders/abandoned/:userId', getCommandesAbandonnees);
export default router;