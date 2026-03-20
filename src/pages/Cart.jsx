import { useContext } from "react"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import { CartContext } from "../context/CartContext"



function Cart(){

const {

cart,
removeItem,
increaseQty,
decreaseQty

}=useContext(CartContext)



const total = cart.reduce((sum,item)=>{

return sum + Number(item.price.replace("₹","")) * item.qty

},0)



return(

<>

<Navbar/>

<div className="cart-page">

<h1>Your Cart</h1>



{
cart.length===0 ?

<p>Cart is Empty</p>

:

cart.map((item,index)=>(

<div className="cart-item" key={index}>

<img src={item.img}/>



<div className="cart-info">

<h3>{item.name}</h3>

<p>{item.price}</p>


<div className="qty-box">

<button onClick={()=>decreaseQty(item.name)}>

-

</button>


<span>

{item.qty}

</span>


<button onClick={()=>increaseQty(item.name)}>

+

</button>

</div>



<button
className="remove-btn"
onClick={()=>removeItem(item.name)}
>

Remove

</button>


</div>


</div>

))

}



<h2 className="total">

Total: ₹{total}

</h2>



</div>

<Footer/>

</>

)

}

export default Cart