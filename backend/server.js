const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")

const productRoutes = require("./routes/products")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/herbalyn")
.then(()=>console.log("MongoDB connected"))

app.use("/api/products", productRoutes)

app.get("/", (req,res)=>{
res.send("Backend running successfully 🚀")
})

const PORT = 5000

app.listen(PORT, ()=>{
console.log(`Server running on port ${PORT}`)
})