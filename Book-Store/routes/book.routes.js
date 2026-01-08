const express = require("express");
const router = express.Router();
const { BOOKS } = require("../models/book");
const controller = require("../controllers/book.controller");
router.get("/", controller.getAllbooks);

router.get("/:id", controller.getAllbooksById);

router.post("/", controller.postBook);

router.delete("/:id", controller.deleteBook);

module.exports = router;
