const express = require("express");
const router = express.Router();
const userController = require("../controller/userController");
const protect = require("../authMiddleware/authMiddleware");

router.use(protect.Protect);
router.get("/",protect.Protect,userController.getAllUser);
router.get("/:id",protect.Protect,userController.getUserById);
router.put("/:id",protect.Protect,userController.updateUser);
router.delete("/:id",protect.Protect,userController.deleteUser);

module.exports = router;