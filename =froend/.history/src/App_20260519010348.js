import logo from './logo.svg';
// import './App.css';
import Home from './components/Home';
import { useState, useEffect } from 'react'; 
import Header from './components/Header';
import {Route, Routes, BrowserRouter as Router} from "react-router-dom"; 
import Cart from './components/Cart';
import Footer from './components/Footer';
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';
import Contact from './components/Contact';
import DetailsProduit from './components/DetailsProduit';
import CartItem from './components/CartItem';
import Chekout from './components/Chekout';
function App() {
 const savedPanier = localStorage.getItem('panier') 
  const [panier, setPanier] = useState(savedPanier ? JSON.parse(savedPanier) : []) 
  useEffect(() => {localStorage.setItem('panier', JSON.stringify(panier))}, [panier])
  return (
   <Router> 
        <Header panier={panier} /> 
        <Routes> 
<Route path='/' element={<Home panier={panier} setPanier={setPanier} />}></Route> 
<Route path='/panier' element={<Cart panier={panier} setPanier={setPanier} />}></Route> 
          <Route path='/inscription' element={<SignUp />}></Route> 
          <Route path='/connexion' element={<SignIn />}></Route> 
          <Route path='/contact' element={<Contact />}></Route> 
<Route path='/details/:id'  
       element={<DetailsProduit panier={panier} setPanier={setPanier} />}></Route>
       <Route path="/checkout" element={<Chekout panier={panier}/>}></Route>
        </Routes> 
        <Footer/> 
   </Router> 
  );
}

export default App;
