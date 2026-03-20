import "../styles/categories.css"

import c1 from "../assets/images/bg-1.png"
import c2 from "../assets/images/bg-2.png"
import c3 from "../assets/images/bg-3.png"
import c4 from "../assets/images/bg-4.png"


function Categories(){

return(

<section data-aos="fade-up" className="categories">

<div className="container">


<h2 className="cat-title">

Shop By Category

</h2>


<div className="cat-grid">


<div className="cat-card">

<img src={c1}/>

<p>Herbs</p>

</div>



<div className="cat-card">

<img src={c2}/>

<p>Natural Oils</p>

</div>



<div className="cat-card">

<img src={c3}/>

<p>Ayurvedic Plants</p>

</div>



<div className="cat-card">

<img src={c4}/>

<p>Powders</p>

</div>



</div>


</div>


</section>

)

}

export default Categories