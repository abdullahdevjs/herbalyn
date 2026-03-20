import "../styles/Navbar.css"

import { useContext, useState } from "react"
import { CartContext } from "../context/CartContext"
import { Link, useNavigate } from "react-router-dom"

function Navbar(){

const navigate = useNavigate()
const { cart } = useContext(CartContext)

const [search,setSearch] = useState("")
const [show,setShow] = useState(false)



/* PRODUCT DATA */

const products = [

{ id:1, name:"Bukni Fix Powder" },
{ id:2, name:"Clove Oil" },
{ id:3, name:"Hair Oil" },
{ id:4, name:"Herbal Soap" },
{ id:5, name:"Herbal Gift Set" },
{ id:6, name:"Herbal Reserve Kit" },
{ id:7, name:"Eye Cream" },
{ id:8, name:"Skin Hydration Mist" },
{ id:9, name:"Herbal Shampoo" },
{ id:10, name:"Hair Restoration Duo" }

]



/* FILTER */

const filtered = products.filter(product =>
product.name.toLowerCase().includes(search.toLowerCase())
)



/* SEARCH SUBMIT */

const handleSearch = (e) => {

e.preventDefault()

if(filtered.length > 0){

navigate(`/product/${filtered[0].id}`)

} else {

navigate("/notfound")

}

setSearch("")
setShow(false)

}



return(

<nav className="navbar">

<div className="navWrapper">


{/* LOGO */}

<div className="logo">

<Link to="/">Herbalyn</Link>

</div>



{/* MENU */}

<ul className="navMenu">

<li><Link to="/">Home</Link></li>
<li><Link to="/">Shop</Link></li>
<li><Link to="/">About</Link></li>
<li><Link to="/">Contact</Link></li>

</ul>



{/* RIGHT SIDE */}

<div className="navRight">


{/* SEARCH */}

<div className="searchContainer">

<form onSubmit={handleSearch}>

<input
type="text"
placeholder="Search products..."
value={search}
onChange={(e)=>{
setSearch(e.target.value)
setShow(true)
}}
/>

<button type="submit">
🔍
</button>

</form>



{show && search !== "" && (

<div className="searchDropdown">

{filtered.length > 0 ? (

filtered.map(product => (

<div
key={product.id}
className="dropdownItem"
onClick={()=>{

navigate(`/product/${product.id}`)
setSearch("")
setShow(false)

}}
>

{product.name}

</div>

))

) : (

<div className="noResult">

No product matched

</div>

)}

</div>

)}

</div>



{/* CART */}

<Link to="/cart" className="cartIcon">

🛒

<span className="cartCount">

{cart.length}

</span>

</Link>



</div>

</div>

</nav>

)

}

export default Navbar