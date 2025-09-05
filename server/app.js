import dotenv from "dotenv"
import express from "express"
import cors from "cors"
import http from "http"
import {Server} from "socket.io"

import dbConnect from "./db-connect.js"

import socketHandler from "./socket-handler.js"

import authRouter from "./routes/auth-routes.js"

dotenv.config()

const PORT = process.env.PORT || 8000
const CLIENT_URL = process.env.CLIENT_URL


const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended: true}))

const server = http.createServer(app)

const io = new Server(server, {
    cors: [CLIENT_URL, process.env.CLIENT_NETWORK_URL]
})


dbConnect()

socketHandler(io)


app.use("/auth", authRouter)


server.listen(PORT, () => {
    console.log(`Server running on PORT ${PORT}`)
})