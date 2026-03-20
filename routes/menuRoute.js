const express = require("express");
const protect = require("../middleware/authmiddleware");
const checkRole = require("../middleware/roleMiddleware");
const { addMenu, updateMenu, getOwnerMenu, getMenu } = require("../controller/menuController");

const router = express.Router();

router.post("/", protect, checkRole("OWNER"), addMenu)

router.patch("/:itemId", protect, checkRole("OWNER"), updateMenu)
router.get("/me", protect, checkRole("OWNER"), getOwnerMenu)
router.post("/",  getMenu)

module.exports = router;