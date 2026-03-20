import { useState, useEffect } from "react"
import "../styles/hero.css"

import bg1 from "../assets/images/bg-1.png"
import bg2 from "../assets/images/bg-2.png"
import bg3 from "../assets/images/bg-3.png"
import bg4 from "../assets/images/bg-4.png"


function Hero(){

const images=[bg1,bg2,bg3,bg4]

const [current,setCurrent]=useState(0)


useEffect(()=>{

const slider=setInterval(()=>{

setCurrent((prev)=>(prev+1)%images.length)

},4000)

return()=>clearInterval(slider)

},[])



return(

<section
data-aos="fade-up"
className="hero"
style={{backgroundImage:`url(${images[current]})`}}
>

<div className="hero-overlay">


<div className="hero-container">


<div className="hero-text">


<h1>

Pure Herbal Products

</h1>


<p>

Natural Ayurvedic Products for Healthy Living

</p>


<button className="hero-btn">

Shop Now

</button>


</div>


</div>


</div>


</section>

)

}

export default Hero