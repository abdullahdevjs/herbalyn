import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

import CartProvider from "./context/CartContext"
import SearchProvider from "./context/SearchContext"

ReactDOM.createRoot(document.getElementById('root')).render(

<SearchProvider>

<CartProvider>

<App />

</CartProvider>

</SearchProvider>

)