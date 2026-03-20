import "../styles/products.css";

import { useContext,useEffect,useRef,useState } from "react";

import { SearchContext } from "../context/SearchContext";

import { useNavigate } from "react-router-dom";


import p1 from "../assets/images/bukni-fix.jpg";
import p2 from "../assets/images/clove-oil.jpg";
import p3 from "../assets/images/hair-oil.jpg";
import p4 from "../assets/images/herbal-soap.jpg";
import p5 from "../assets/images/herbal-gift-set.jpg";
import p6 from "../assets/images/herbal-reserve-kit.jpg";
import p7 from "../assets/images/herbalyn-eye-cream.jpg";
import p8 from "../assets/images/skin-hydration-mist.jpg";
import p9 from "../assets/images/vivid-shampoo.jpg";
import p10 from "../assets/images/hair-restoration-duo.jpg";


function Products(){

const navigate = useNavigate()

const {search}=useContext(SearchContext)

const sectionRef=useRef(null)

const [active,setActive]=useState("")



const products=[

{id:1,img:p1,name:"Bukni Fix Powder",price:"₹199"},
{id:2,img:p2,name:"Clove Oil",price:"₹299"},
{id:3,img:p3,name:"Hair Oil",price:"₹249"},
{id:4,img:p4,name:"Herbal Soap",price:"₹149"},
{id:5,img:p5,name:"Herbal Gift Set",price:"₹599"},
{id:6,img:p6,name:"Herbal Reserve Kit",price:"₹799"},
{id:7,img:p7,name:"Eye Cream",price:"₹349"},
{id:8,img:p8,name:"Skin Hydration Mist",price:"₹299"},
{id:9,img:p9,name:"Herbal Shampoo",price:"₹399"},
{id:10,img:p10,name:"Hair Restoration Duo",price:"₹699"}

]



const filteredProducts = products.filter(item=>

item.name.toLowerCase().includes(search.toLowerCase())

)



useEffect(()=>{

if(search!==""){

sectionRef.current.scrollIntoView({

behavior:"smooth"

})

setActive(search)



setTimeout(()=>{

setActive("")

},3000)

}

},[search])



return(

<section ref={sectionRef} className="products">

<div className="container">


<h2 className="product-title">

Our Herbal Products

</h2>



<div className="product-grid">


{

filteredProducts.map((item,index)=>(


<div

key={index}

className={

active===item.name

?

"product-card glow"

:

"product-card"

}

>


<div className="product-img">

<img src={item.img}/>

</div>


<h3>

{item.name}

</h3>


<p className="price">

{item.price}

</p>



<button

onClick={()=>navigate(`/product/${item.id}`)}

>

View Product

</button>


</div>


))

}


</div>


</div>

</section>

)

}

export default Products