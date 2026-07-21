const Product = require('../models/product');


exports.createProduct = async (req, res) => {
    try {
        console.log(req.body)
        const { name, description, price, imageUrl, stock } = req.body;
        
        const newProduct = new Product({ 
            name, 
            description, 
            price, 
            imageUrl, 
            stock 
        });
        
        await newProduct.save();
        res.status(201).json({ message: "Product added successfully!", product: newProduct });

    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};


exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};