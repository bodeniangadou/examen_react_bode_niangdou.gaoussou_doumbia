import logo from './logo.svg';
// import './App.css';
import Home from './components/Home';
import Header from './components/Header';
import {Route, Routes, BrowserRouter as Router} from "react-router-dom"; 
import Cart from './components/Cart';
import Footer from './components/Footer';
import SignIn from './components/SignIn';
function App() {
  return (
   <Router> 
        <Header /> 
        <Routes> 
          <Route path='/' element={<Home />}></Route> 
          <Route path='/panier' element={<Cart />}></Route> 
                    <Route path='/inscription' element={<SignIn />}></Route> 
          <Route path='/connexion' element={<Cart />}></Route> 

        </Routes> 
        <Footer/> 
   </Router> 
  );
}

export default App;
