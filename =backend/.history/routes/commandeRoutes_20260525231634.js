import { Router } from 'express';
import { createCommande, getCommandesIncompletes } from '../controllers/commandeController.js';

const router = Router();

// C'est cette route que ton Axios appelle avec /orders/create
router.post('/orders/create', createCommande);
router.get('/orders/incomplete', getCommandesIncompletes);
export default router;