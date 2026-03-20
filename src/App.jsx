import { BrowserRouter, Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import ProductPage from "./pages/ProductPage"
import Cart from "./pages/Cart"

import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import ScrollToTop from "./components/ScrollToTop"

function App(){

return(

<BrowserRouter>

<ScrollToTop/>

<Navbar/>

<Routes>

<Route path="/" element={<Home/>} />

<Route path="/product/:id" element={<ProductPage/>} />

<Route path="/cart" element={<Cart/>} />

</Routes>

<Footer/>

</BrowserRouter>

)

}

export default App