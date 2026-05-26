import logo from './logo.svg';
// import './App.css';
import Home from './components/Home';
import Header from './components/Header';
import {Route, Routes, BrowserRouter as Router} from "react-router-dom"; 

function App() {
  return (
    <div className="App">
      <Header/>
      <Home/>
    </div>
  );
}

export default App;
