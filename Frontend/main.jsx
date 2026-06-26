import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { CharacterProvider } from './context/CharacterContext.jsx';

// Wrap the application with CharacterProvider to supply global state via Context API.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <CharacterProvider>
      <App />
    </CharacterProvider>
  </React.StrictMode>
);
