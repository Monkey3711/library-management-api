const authorController = require("../controller/authorController");
const express = require("express");
const router = express.Router();
const {Protect} = require("../authMiddleware/authMiddleware");


router.get("/",authorController.getAllAuthor);
router.get("/:id",authorController.getAuthorById);
router.put("/:id",Protect,authorController.updateAuthor);
router.delete("/:id",Protect,authorController.deleteAuthor);

module.exports = router;