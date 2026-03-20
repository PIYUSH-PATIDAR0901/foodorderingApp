require("dotenv").config();

const express = require("express");
const http = require("http")
const connectDB = require("./config/db")
const initSocket = require("./socket/socket")

const authRoutes = require("./routes/authRoute")
const menuRoutes = require("./routes/menuRoute")
const orderRoute = require('./routes/orderRoute')


const app = express();

connectDB();

app.use(express.json());

app.use("/api/auth", authRoutes)
app.use("/api/menu", menuRoutes)
app.use("/api/orders", orderRoute)


const server = http.createServer(app);

const io = initSocket(server)

app.use((req, res, next)=>{
    req.io = io,
    next()
})

server.listen(process.env.PORT, ()=> {
    console.log(`Server running ${process.env.PORT}`)
})