import express, { Request, Response } from "express"
import "dotenv/config"
import { connectDB } from "./config/prisma.js"
import authRouter from "./routes/auth.route.js"
import cors from "cors"
import cookieParser from "cookie-parser"
const app = express()

app.use(
    cors({
        origin:process.env.CLIENT_URL,
        credentials:true
    })
)

app.use(express.json())
app.use(cookieParser())

const PORT = process.env.PORT

app.get("/health",(req:Request, res:Response)=>{
    res.json({message:"Server is running!"})
})

app.use("/api/auth",authRouter)

app.listen(PORT,()=>{
    console.log(`Server running on http://locahost:${PORT}`)
    connectDB()
})