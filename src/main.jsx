
import React from 'react' 
import ReactDOM from 'react-dom/client'
import App from './App.jsx' // Make sure this path matches your file structure
import './index.css'
import AuthProvider from './context/AuthProvider.jsx'


ReactDOM.createRoot(document.getElementById('root')).render(
  // The error triggers here because it tries to use 'React'
  <React.StrictMode> 
      <AuthProvider>
        <App />
      </AuthProvider>

  </React.StrictMode>,
)