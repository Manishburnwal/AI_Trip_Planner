import express, { Request, Response } from "express"
import "dotenv/config"
import { connectDB } from "./config/prisma.js"

const app = express()

const PORT = process.env.PORT

app.get("/health",(req:Request, res:Response)=>{
    res.json({message:"Server is running!"})
})

app.listen(PORT,()=>{
    console.log(`Server running on http://locahost:${PORT}`)
    connectDB()
})