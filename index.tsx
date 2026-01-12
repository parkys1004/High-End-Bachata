import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Remove the static HTML body content to mount the React app
document.body.innerHTML = '';

const rootElement = document.createElement('div');
rootElement.id = 'root';
document.body.appendChild(rootElement);

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
