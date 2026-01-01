import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Import Bootstrap once here so it is available in all components
import 'bootstrap/dist/css/bootstrap.min.css';

// This is the bridge between your code and the browser's DOM
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);