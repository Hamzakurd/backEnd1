import express from "express"
import { connectDB } from "./src/config/db.js"
import categoriesRoutes from "./src/routes/category.Routes.js"
import dotenv from "dotenv"
import userRoutes from "../server/src/routes/user.Routes.js"
import authRoutes from "../server/src/routes/auth.Routes.js"
import productsRoutes from "./src/routes/products.Routes.js"
dotenv.config()
const app = express()
app.use(express.json());
connectDB()

app.get('/helath',(req,res) => {
    res.send('hello world, the server is running')
})
app.use('/api' , categoriesRoutes)
app.use('/api' , productsRoutes)
app.use('/api' , userRoutes)
app.use('/api' , authRoutes)
const port = process.env.PORT
app.listen(port , ()=> {
    console.log("server is connected on port: https://localhost:3000/" ,port);
})

