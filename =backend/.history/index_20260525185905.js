import express from 'express' 
import cors from 'cors' 
import dotenv from 'dotenv' 
import produitRouter from './routes/ProduitRoutes.js' 
// 1. AJOUTE CETTE LIGNE : On importe le nouveau routeur d'authentification
import authRouter from './routes/authRouter.js' 

dotenv.config() 
 
const app = express() 
 
app.use(cors()); 
app.use(express.json()); 

app.use(produitRouter) 
// 2. AJOUTE CETTE LIGNE : On dit à Express d'utiliser les routes d'authentification
app.use(authRouter) 

const PORT = process.env.APP_PORT || 4000 
app.listen(PORT, () => { 
  console.log(`Server is running on port ${PORT}`) 
})