

const mongoose = require("mongoose");


const userSchema = new mongoose.Schema({
    name:{
        type: String,
        require: true,
        minLength: 3
    },
    email:{
        type:String,
        unique: true
    },
    password: String,
    role:{
        type: String,
        enum: ["OWNER", "CUSTOMER"]
    }
})

module.exports = mongoose.model("User", userSchema)