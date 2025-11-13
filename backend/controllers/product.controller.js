import Product from "../models/product.model.js";

export const getProduct = async (req, res) => {
    try {
        const products = await Product.find({});
        res.status(200).json({ success: true, data: products })
    } catch (error) {
        console.log("Error in fetching products", error.message);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

export const postProduct = async (req, res) => {
    console.log(req.body); //  
    const product = req.body; //User will send this data

    if (!product.name || !product.price || !product.image) {
        return res.status(400).json({ success: false, message: "Please provide all fields" });
    }

    const newProduct = new Product(product)

    try {
        await newProduct.save();
        res.status(201).json({ success: true, data: newProduct });
    } catch (error) {
        console.error("Error in Create product:", error.message);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

export const updateProduct = async (req, res) => {
    const {id} = req.params;
    const product = req.body;
    
    try{
        const updateProduct = await Product.findByIdAndUpdate(id, product, { new: true });
        if(!updateProduct){
            return res.status(404).json({success:false, message:"Product not found"});
        }
        res.status(200).json({success: true, data:updateProduct});
    }catch(error){
        console.error(error); // para ver el error real
        res.status(500).json({success: false, message: "Server Error"});
    }
};

export const deleteProduct = async (req, res) => {
    const { id } = req.params
    console.log("id", id)

    try {
        await Product.findByIdAndDelete(id);
        res.status(200).json({ success: true, message: "Product deleted" })
    } catch (error) {
        console.error("Error in deleting product:", error.message)
        res.status(404).json({ success: false, message: "Product no found" });
    }
};