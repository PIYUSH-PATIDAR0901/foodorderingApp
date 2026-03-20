
const Menu = require("../models/menuSchema")
// const redisClient = require("../config/redis")

const addMenu = async(req, res)=>{
    const { name, price, category } = req.body;
 try {
     const item = await Menu.create({
        name, 
        price,
        category,
        owner: req.user?._id
    })

    // await redisClient.del("menu")

    res.json(item)
 } catch (error) {
    res.json(error)
 }
   
}

const updateMenu = async(req, res)=>{
   try {
    const item = await Menu.findByIdAndUpdate(
         req.params.itemId,
         req.body,
         {new: true}
    )
    res.json(item)
   } catch (error) {
    res.json(error)
   }
    
}

const getOwnerMenu = async(req, res)=>{
   try {
    const menu = await Menu.find(
         {
            owner: req.user._id
         }
    )
    res.json(menu)
   } catch (error) {
    res.json(error)
   }
    
}

const getMenu = async(req, res)=>{
    const {page = 1, limit = 5, category} = req.query;
   try {
   
    // const cache = await redisClient.get("menu")

    if(cache){
        return res.json(JSON.parse(cache))
    }
    let filter = {};

    if(category) filter.category = category;

    const menu = await Menu.find(filter).skip((page - 1) * limit).limit(Number(limit))

    // await redisClient.set("menu", JSON.stringify(menu))

    res.json(menu)

   } catch (error) {
    res.json(error)
   }
    
}

module.exports = {
    addMenu, 
    updateMenu,
    getOwnerMenu,
    getMenu
}