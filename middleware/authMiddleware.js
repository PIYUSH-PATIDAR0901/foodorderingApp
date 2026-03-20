const jwt = require("jsonwebtoken");
const User = require("../models/userSchema")

const protect = async (req, res, next)=>{

    let token = req.headers.authrization;

    if(token){
        token = token.split(" ")[1];

        const decode = jwt.verify(token, process.env.JWT_SECRET)

        req.user = await User.findById(decode.id).select("-password");

        next()
    }else{
        res.status(401).json({
            message: "Not authorized"
        });
    }
} 

module.exports = protect