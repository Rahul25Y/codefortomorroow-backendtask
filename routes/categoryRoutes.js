const express = require("express");
const { addCategory, getCategories, updateCategory, deleteCategory } = require("../controllers/categoryController");
const router = express.Router();
const jwtAuthUserVerify = require('../middleware/auth');

router.use(jwtAuthUserVerify);
router.post("/category", addCategory);
router.get("/categories", getCategories);
router.put("/category/:categoryId", updateCategory);
router.delete("/category/:categoryId", deleteCategory);

module.exports = router;