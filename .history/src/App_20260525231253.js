import logo from './logo.svg';
// import './App.css';
import Home from './components/Home';
import { useState, useEffect } from 'react'; 
import Header from './components/Header';
import { Route, Routes, BrowserRouter as Router } from "react-router-dom"; 
import Cart from './components/Cart';
import Footer from './components/Footer';
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';
import Contact from './components/Contact';
import DetailsProduit from './components/DetailsProduit';
import Paiement from './components/Paiement';

import CartItem from './components/CartItem';
import Chekout from './components/Chekout';
import ForgotPassword from './components/ForgotPassword';
import axios from 'axios';
import { AuthProvider } from './context/AuthContext';
import Deconnexion from './components/Deconnexion';
import Profil from './components/Profil';

// 1. 🔥 Ajoute l'importation de ta nouvelle page ici :
import CommandesIncompletes from './components/CommandesIncompletes';

function App() {
  const savedPanier = localStorage.getItem('panier') 
  const [panier, setPanier] = useState(savedPanier ? JSON.parse(savedPanier) : []) 
  
  useEffect(() => {
    localStorage.setItem('panier', JSON.stringify(panier))
  }, [panier])

  return (
    <AuthProvider>
      <Router> 
        <Header panier={panier} /> 
        <Routes> 
          <Route path='/profil' element={<Profil />}></Route>
          <Route path='/' element={<Home panier={panier} setPanier={setPanier} />}></Route> 
          <Route path='/panier' element={<Cart panier={panier} setPanier={setPanier} />}></Route> 
          <Route path='/inscription' element={<SignUp />}></Route> 
          <Route path='/forgot-password' element={<ForgotPassword />}></Route>
          <Route path='/connexion' element={<SignIn />}></Route> 
          <Route path='/signin' element={<SignIn />}></Route> 
          <Route path='/paiement/:commandeId' element={<Paiement />}></Route>      
          <Route path='/deconnexion' element={<Deconnexion />}></Route>
          <Route path='/signout' element={<Deconnexion />}></Route>
          <Route path='/contact' element={<Contact />}></Route> 
          <Route path='/details/:id' element={<DetailsProduit panier={panier} setPanier={setPanier} />}></Route>
          <Route path='/checkout' element={<Chekout panier={panier} setPanier={setPanier} />}></Route> 

          {/* 2. 🎯 Ajoute la route officielle pour ton TP ici : */}
          <Route path='/commandes-incompletes' element={<CommandesIncompletes />}></Route>

        </Routes> 
        <Footer/> 
      </Router> 
    </AuthProvider>
  );
}

export default App;