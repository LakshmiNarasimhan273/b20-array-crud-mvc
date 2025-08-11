const products = require("../model/ProductModel");

// GET Method
const getProducts = (req, res) => {
    res.status(200).json(products);
}

// POST Method
const createProduct = (req, res) => {
    const {title, price, description} = req.body;
    if(!title || !price || !description){
        return res.status(400).json({message: "All fields are required"});
    }
    const newProduct = {
        id: products.length ? products[products.length - 1].id + 1 : 1,
        title,
        price,
        description
    }
    products.push(newProduct);
    res.status(201).json({message: "Product created successfully"});
}

// PUT Method
const editProduct = (req, res) => {
    const id = parseInt(req.params.id);
    const {title, price, description} = req.body;
    const product = products.find(data => data.id === id);

    // Condition for data updation

    if(product){
        product.title = title ?? product.title;
        product.price = price ?? product.price;
        product.description = description ?? product.description;
        res.status(200).json({message: "Product updated"});
    }else{
        res.status(404).json({message: "Product not found"});
    }

}

// DELETE Method
const deleteProduct = (req, res) => {
    const id = parseInt(req.params.id);
    const index = products.findIndex(data => data.id === id);

    if(index !== -1){
        const deletedProduct = products.splice(index, 1);
        res.status(200).json({message: "Product deleted"});
    }else{
        res.status(404).json({message: "Product not found"});
    }
}

module.exports = {getProducts, createProduct, editProduct, deleteProduct};