import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AuthProvider } from './context/AuthContext'; // 1. Ajoute cet import

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* 2. Enveloppe ton App ici */}
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);