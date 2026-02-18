
const borrowController = require("../controller/borrowController");
const express = require("express");
const router = express.Router();
const protect = require("../authMiddleware/authMiddleware");

router.post("/borrow/:id",borrowController.BorrowBooks);
router.put("/return/:id",borrowController.returnBooks);
router.get("/all",protect.Protect,protect.authorize("Admin"),borrowController.getAllBorrow);

module.exports = router;

