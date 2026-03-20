
const Order = require("../models/orderSchema");
const Menu = require("../models/menuSchema");

const createOrder = async(req, res)=>{
    
 try {
   const { items} = req.body;
    const total = 0;

    for(let item of items){
        const menu = await Menu.findById(item?.menuItem)

        total += menu.price + item?.quantity;
    }
    const order = await Order.create({
        customer: req.user._id,
        restaurant: items[0].restaurant,
        items,
        totalPrice: total
    })

    req.io.emit("neworder", order)

    res.json(order)
 } catch (error) {
    res.json(error)
 }
   
}

const getCustomerOrders = async(req, res)=>{
    try {
        const orders = await Order.find({
            restaurant: req.user._id,
        })
        res.json(orders)
    } catch (error) {
        res.json(error)
    }
}

const acceptOrder = async(req, res)=>{

    try {
        const order = await Order.findByIdAndUpdate(req.params.orderId, {status: "accepted"}, {new: true})

        res.json(order)
    } catch (error) {
        res.json(error)
    }
}

const getResturantOrder = async(req, res)=>{

    try {
        const order = await Order.find({restaurant: req.user._Id})

        res.json(order)
    } catch (error) {
        res.json(error)
    }
}

const cancelOrder = async(req, res)=>{

    try {
        const order = await await Order.findByIdAndUpdate(req.params.orderId, {status: "cancelled"}, {new: true})
        res.json(order)
    } catch (error) {
        res.json(error)
    }
}

module.exports = {
    createOrder, 
    getCustomerOrders,
    acceptOrder,
    getResturantOrder,
    cancelOrder
}