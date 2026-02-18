const express = require("express");
const router = express.Router();
const bookController = require("../controller/booksController");

router.get("/",bookController.getAllBooks);
router.get("/:id",bookController.getBookById);
router.put("/:id",bookController.updateBook);
router.delete("/:id",bookController.deletBook);

module.exports = router;
