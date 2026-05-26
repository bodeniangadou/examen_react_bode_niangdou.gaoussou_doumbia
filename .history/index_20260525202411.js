import express from 'express' 
import cors from 'cors' 
import dotenv from 'dotenv' 
import produitRouter from './routes/ProduitRoutes.js' 
import authRouter from './routes/authRouter.js' 
import commandeRouter from './routes/commandeRoutes.js';
dotenv.config() 
 
const app = express() 
 
app.use(cors()); 
app.use(express.json()); 

app.use(produitRouter) 
app.use(authRouter) 
app.use(commandeRouter);
const PORT = process.env.APP_PORT || 4000 
app.listen(PORT, () => { 
  console.log(`Server is running on port ${PORT}`) 
})