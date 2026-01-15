import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './myCss.css'
import Products from "./compoents/products"
import Signup from './compoents/Signup'
import {Routes, Route} from "react-router-dom"
import Navigation from './compoents/Navigation'
import Login from "./compoents/Login"
import AuthProvider from './AuthContext'
import AuthGuard from './AuthGuard' 
import ProductDetail from './compoents/ProductDetail'
import './myCss2.css'

function App() {
  return (
    <AuthProvider>
      <Navigation />
      <main className="app-wrapper">
        <Routes>
          <Route 
            path="/" 
            element={
              <AuthGuard>
                <Products />
              </AuthGuard>
            } 
          />
          <Route path="users/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path='/' element={<Products/>} />
          <Route path="/products/:id" element={<ProductDetail />} />
        </Routes>
      </main>
    </AuthProvider>
  )
}
export default App

