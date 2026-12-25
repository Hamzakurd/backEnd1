import express from "express"
import { connectDB } from "./src/config/db.js"
import categoriesRoutes from "./src/routes/category.Routes.js"
import dotenv from "dotenv"
import bodyParser from "body-parser"
dotenv.config()
const app = express()
app.use(express.json());
connectDB()

app.get('/helath',(req,res) => {
    res.send('hello world, the server is running')
})
app.use('/api' , categoriesRoutes)

const port = process.env.PORT
app.listen(port , ()=> {
    console.log("server is connected on port: https://localhost:3000/" ,port);
})

