const express = require("express");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// In-memory product storage
let products = [];
let nextId = 1;

// 1. CREATE PRODUCT
app.post("/products", (req, res) => {
    const { name, price, description } = req.body;

    if (!name || price === undefined || price === null) {
        return res.status(400).json({
            message: "Name and price are required"
        });
    }

    if (typeof price !== "number" || price < 0) {
        return res.status(400).json({
            message: "Price must be a non-negative number"
        });
    }

    const newProduct = {
        id: nextId++,
        name,
        price,
        description: description || ""
    };

    products.push(newProduct);

    res.status(201).json({
        message: "Product created successfully",
        product: newProduct
    });
});

// 2. GET ALL PRODUCTS
app.get("/products", (req, res) => {
    res.status(200).json(products);
});

// 3. GET PRODUCT BY ID
app.get("/products/:id", (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.status(200).json(product);
});

// 4. UPDATE PRODUCT
app.put("/products/:id", (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const { name, price, description } = req.body;

    if (name !== undefined) {
        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                message: "Name must be a non-empty string"
            });
        }
    }

    if (price !== undefined) {
        if (typeof price !== "number" || price < 0) {
            return res.status(400).json({
                message: "Price must be a non-negative number"
            });
        }
    }

    if (description !== undefined &&
        typeof description !== "string") {
        return res.status(400).json({
            message: "Description must be a string"
        });
    }

    if (name !== undefined) product.name = name;
    if (price !== undefined) product.price = price;
    if (description !== undefined) {
        product.description = description;
    }

    res.status(200).json({
        message: "Product updated successfully",
        product
    });
});

// 5. DELETE PRODUCT
app.delete("/products/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const deletedProduct = products.splice(index, 1)[0];

    res.status(200).json({
        message: "Product deleted successfully",
        product: deletedProduct
    });
});

// START SERVER
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});