

import { useParams } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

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

function ProductPage() {

const { id } = useParams();

const { addToCart } = useContext(CartContext);


/* ================= PRODUCTS DATABASE ================= */

const products = [

{
id:1,
img:p1,
name:"Bukni Fix Powder",
price:"₹199",

desc:

"Bukni Fix Powder is a premium Ayurvedic herbal formulation prepared using carefully selected natural herbs. It supports digestion and improves overall health naturally. Regular use strengthens the immune system and helps maintain a healthy lifestyle.",

ingredients:

"Amla, Harad, Baheda, Ginger Extract, Natural Herbal Powder",

usage:

"Take one spoon daily with warm water or milk. Best results when used regularly.",

storage:

"Store in cool and dry place away from direct sunlight.",

benefits:[

"Improves digestion",
"Supports immunity",
"100% Natural",
"Chemical Free",
"Safe for daily use"

]

},



{
id:2,
img:p2,
name:"Clove Oil",
price:"₹299",

desc:

"Clove Oil is a pure herbal oil extracted from natural cloves. It contains antibacterial and healing properties. It helps support healthy skin and natural protection.",

ingredients:

"Pure Clove Extract Oil",

usage:

"Apply gently on affected area or mix with carrier oil.",

storage:

"Keep bottle tightly closed and store in cool place.",

benefits:[

"Natural antiseptic",
"Healthy skin",
"Pure herbal oil",
"Chemical free",
"Multipurpose use"

]

},



{
id:3,
img:p3,
name:"Hair Oil",
price:"₹249",

desc:

"Herbal Hair Oil nourishes hair roots and improves strength. It reduces hair fall and promotes natural growth while providing natural shine.",

ingredients:

"Amla Oil, Coconut Oil, Bhringraj, Neem Extract",

usage:

"Massage gently into scalp and leave overnight.",

storage:

"Store in dry place.",

benefits:[

"Reduces hair fall",
"Promotes growth",
"Strong roots",
"Natural shine",
"Herbal formula"

]

},



{
id:4,
img:p4,
name:"Herbal Soap",
price:"₹149",

desc:

"Herbal Soap gently cleans the skin and maintains moisture balance. It keeps skin soft and healthy without harmful chemicals.",

ingredients:

"Aloe Vera, Neem Extract, Natural Oils",

usage:

"Apply on wet skin and rinse with water.",

storage:

"Keep in dry soap case.",

benefits:[

"Soft skin",
"Natural glow",
"Moisturizing",
"Chemical free",
"Daily use safe"

]

},



{
id:5,
img:p5,
name:"Herbal Gift Set",
price:"₹599",

desc:

"Herbal Gift Set includes premium herbal products made from natural ingredients. Perfect for gifting and personal care.",

ingredients:

"Mixed Herbal Products",

usage:

"Use products as directed.",

storage:

"Store in dry place.",

benefits:[

"Premium products",
"Natural ingredients",
"Safe use",
"Gifting purpose",
"Complete care"

]

},



{
id:6,
img:p6,
name:"Herbal Reserve Kit",
price:"₹799",

desc:

"Herbal Reserve Kit contains selected herbal products that provide complete herbal care and long lasting results.",

ingredients:

"Premium Herbal Mix",

usage:

"Use regularly for best results.",

storage:

"Store in cool place.",

benefits:[

"Complete care",
"Natural herbs",
"Premium quality",
"Safe use",
"Long results"

]

},



{
id:7,
img:p7,
name:"Eye Cream",
price:"₹349",

desc:

"Herbal Eye Cream reduces dark circles and nourishes delicate skin around eyes.",

ingredients:

"Almond Oil, Aloe Vera",

usage:

"Apply gently around eyes.",

storage:

"Keep in cool place.",

benefits:[

"Reduces dark circles",
"Soft skin",
"Healthy eyes",
"Natural formula",
"Safe use"

]

},



{
id:8,
img:p8,
name:"Skin Hydration Mist",
price:"₹299",

desc:

"Skin Hydration Mist refreshes skin and maintains moisture balance.",

ingredients:

"Rose Water, Aloe Vera",

usage:

"Spray on face and let dry.",

storage:

"Store away from sunlight.",

benefits:[

"Hydrates skin",
"Natural glow",
"Refreshing",
"Daily use",
"Safe formula"

]

},



{
id:9,
img:p9,
name:"Herbal Shampoo",
price:"₹399",

desc:

"Herbal Shampoo gently cleans hair while protecting natural oils.",

ingredients:

"Amla, Reetha, Shikakai",

usage:

"Apply on wet hair and rinse.",

storage:

"Keep closed after use.",

benefits:[

"Gentle clean",
"Healthy hair",
"Natural herbs",
"Safe shampoo",
"Daily use"

]

},



{
id:10,
img:p10,
name:"Hair Restoration Duo",
price:"₹699",

desc:

"Hair Restoration Duo repairs damaged hair and improves strength.",

ingredients:

"Herbal Oil + Shampoo",

usage:

"Use regularly for best results.",

storage:

"Store in dry place.",

benefits:[

"Repairs hair",
"Strong hair",
"Natural formula",
"Growth support",
"Safe use"

]

}

]



/* ================= FIND PRODUCT ================= */

const product = products.find(p=>p.id==id)



return(

<>



<div className="product-page">


<div className="product-box">


<div className="product-image">

<img src={product.img}/>

</div>



<div className="product-details">


<h1>{product.name}</h1>

<h2>{product.price}</h2>



<p>

{product.desc}

</p>



<h3>Benefits</h3>

<ul>

{

product.benefits.map((b,i)=>(

<li key={i}>✔ {b}</li>

))

}

</ul>



<h3>Ingredients</h3>

<p>

{product.ingredients}

</p>



<h3>How To Use</h3>

<p>

{product.usage}

</p>



<h3>Storage</h3>

<p>

{product.storage}

</p>



<button onClick={()=>addToCart(product)}>

Add To Cart

</button>



</div>

</div>



{/* REVIEWS */}


<div className="reviews">


<h2>

Customer Reviews

</h2>



<div className="review">

⭐⭐⭐⭐⭐ Very good herbal product.

</div>



<div className="review">

⭐⭐⭐⭐⭐ Natural and effective.

</div>



<div className="review">

⭐⭐⭐⭐⭐ Good quality.

</div>


</div>



{/* RELATED PRODUCTS */}


<h2 className="related-title">

Related Products

</h2>



<div className="related-grid">


{

products.slice(0,4).map((item,index)=>(


<div

key={index}

className="related-card"

onClick={()=>window.location=`/product/${item.id}`}

>


<img src={item.img}/>


<h4>{item.name}</h4>


<p>{item.price}</p>


</div>


))

}


</div>



</div>





</>

)

}

export default ProductPage