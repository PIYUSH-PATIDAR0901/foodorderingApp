
const mongoose = require("mongoose");

const connectDB = async()=>{

    console.log("process.env.MONGO_DB_URL", process.env.MONGO_DB_URL)
    try {
        await mongoose.connect(process.env.MONGO_DB_URL);
        console.log("Database Connected Successfully")
    } catch (error) {
        console.log(error)
    }
}

module.exports = connectDB;