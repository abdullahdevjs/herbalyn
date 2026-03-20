import { createContext, useState } from "react"

export const CartContext = createContext()

function CartProvider({children}){

const [cart,setCart]=useState([])



// ADD PRODUCT

const addToCart=(product)=>{

const exist=cart.find(item=>item.name===product.name)

if(exist){

setCart(

cart.map(item=>

item.name===product.name

?

{...item,qty:item.qty+1}

:

item

)

)

}

else{

setCart([...cart,{...product,qty:1}])

}

}



// REMOVE PRODUCT

const removeItem=(name)=>{

setCart(cart.filter(item=>item.name!==name))

}



// INCREASE QTY

const increaseQty=(name)=>{

setCart(

cart.map(item=>

item.name===name

?

{...item,qty:item.qty+1}

:

item

)

)

}



// DECREASE QTY

const decreaseQty=(name)=>{

setCart(

cart.map(item=>

item.name===name && item.qty>1

?

{...item,qty:item.qty-1}

:

item

)

)

}



return(

<CartContext.Provider

value={{

cart,

addToCart,

removeItem,

increaseQty,

decreaseQty

}}

>

{children}

</CartContext.Provider>

)

}

export default CartProvider