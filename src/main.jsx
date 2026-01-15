import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './myCss2.css'
import './myCss.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import AuthProvider from './AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthProvider>
      <App />
    </AuthProvider>
  </BrowserRouter>,
)
