const express = require("express");
const protect = require("../middleware/authmiddleware");
const checkRole = require("../middleware/roleMiddleware");
const { createOrder, getCustomerOrders, getResturantOrder, acceptOrder, cancelOrder } = require("../controller/orderController");

const router = express.Router();

router.post("/", protect, checkRole("CUSTOMER"), createOrder)

router.get("/me", protect, checkRole("CUSTOMER"), getCustomerOrders)
router.get("/restaurant", protect, checkRole("OWNER"), getResturantOrder)
router.patch("/:orderId/accept", protect, checkRole("OWNER"), acceptOrder)
router.patch("/:orderId/accept", protect, checkRole("OWNER"), cancelOrder)

module.exports = router;