const express = require("express");
const {getProducts, createProduct, editProduct, deleteProduct} = require("../controller/ProductController");
const router = express.Router();

router.get("/products", getProducts); //middlewares
router.post("/products/add", createProduct);
router.put("/products/edit/:id", editProduct);
router.delete("/products/:id", deleteProduct);

module.exports = router;