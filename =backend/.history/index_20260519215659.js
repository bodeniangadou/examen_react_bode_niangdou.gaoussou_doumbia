import express from 'express' 
import cors from 'cors' 
import dotenv from 'dotenv' 
import produitRouter from '/routers/ProduitRoutes.js' 

dotenv.config() 
 
const app = express() 
 
app.use(cors()); 
app.use(express.json()); 
 pp.use(express.json()) 
app.use(produitRouter) 
const PORT = process.env.APP_PORT || 4000 
app.listen(PORT, () => { 
  console.log(`Server is running on port ${PORT}`) 
})