import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { printConsoleLove } from './utils/consoleLove';
import './index.css';

// For the one person who will absolutely open devtools. ❤️
printConsoleLove();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
