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
import CartItem from './components/CartItem';
import Chekout from './components/Chekout';

// 1. On importe la bulle de mémoire (AuthContext)
import { AuthProvider } from './context/AuthContext';
// 2. On importe le composant de déconnexion qu'on va lier juste après
import Deconnexion from './components/Deconnexion';

function App() {
  const savedPanier = localStorage.getItem('panier') 
  const [panier, setPanier] = useState(savedPanier ? JSON.parse(savedPanier) : []) 
  
  useEffect(() => {
    localStorage.setItem('panier', JSON.stringify(panier))
  }, [panier])

  return (
    // 3. On place l'AuthProvider juste ici pour qu'il enveloppe TOUTE l'application
    <AuthProvider>
      <Router> 
        <Header panier={panier} /> 
        <Routes> 
          <Route path='/' element={<Home panier={panier} setPanier={setPanier} />}></Route> 
          <Route path='/panier' element={<Cart panier={panier} setPanier={setPanier} />}></Route> 
          <Route path='/inscription' element={<SignUp />}></Route> 
          
          {/* Tes deux routes de connexion (standard et alias demandé par le prof) */}
          <Route path='/connexion' element={<SignIn />}></Route> 
          <Route path='/signin' element={<SignIn />}></Route> 
          
          {/* Les deux routes de déconnexion demandées par le prof */}
          <Route path='/deconnexion' element={<Deconnexion />}></Route>
          <Route path='/signout' element={<Deconnexion />}></Route>

          <Route path='/contact' element={<Contact />}></Route> 
          <Route path='/details/:id' element={<DetailsProduit panier={panier} setPanier={setPanier} />}></Route>
          <Route path="/checkout" element={<Chekout />}></Route>
        </Routes> 
        <Footer/> 
      </Router> 
    </AuthProvider>
  );
}

export default App;