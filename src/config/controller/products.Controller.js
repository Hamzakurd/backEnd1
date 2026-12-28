import Product from "../../model/product.Model.js";
import Categories from "../../model/categories.Model.js";

export const createProducts = async (req, res) => {
    try {

        const { name, description, price, quantity, cat } = req.body;

        if (!name || !cat) {
            return res.status(400).json({
                message: "please enter a name and choose category"
            });
        }

        if (name.length < 3) {
            return res.status(400).json({
                message: "please enter a valid name"
            });
        }

        if (price == null || quantity == null || price <= 0 || quantity < 0) {
            return res.status(400).json({
                message: "price and quantity must be valid positive number"
            });
        }

        const category = await Categories.findById(cat);

        if (!category) {
            return res.status(404).json({
                message: "category not found"
            });
        }

        const product = await Product.create({
            name,
            description,
            price,
            quantity,
            cat,
        });

        return res.status(201).json({
            message: "products created successfully",
            product
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "internal server error"
        });
    }
};

export const getAllProducts = async (req, res) => {
    try {

        const products = await Product.find();

        if (products.length === 0) {
            return res.status(200).json({
                message: "no product yet",
                products: [],
            });
        }

        return res.status(200).json({
            message: "gets",
            products
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "internal server error"
        });
    }
};

export const getProductById = async (req, res) => {
    try {

        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                message: "no id provided"
            });
        }

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                message: "this product not found"
            });
        }

        return res.status(200).json({
            message: "gets",
            product
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "internal server error"
        });
    }
};
export const deleteProduct = async (req, res) => {
    try {

        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                message: "no id provided"
            });
        }

        const product = await Product.findByIdAndDelete(id);

        if (!product) {
            return res.status(404).json({
                message: "this product not found"
            });
        }

        return res.status(200).json({
            message: "product deleted",
            product
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "internal server error"
        });
    }
};
export const updateProduct = async (req,res)=>{
    try{
        const { id } = req.params;
        const { name, description, price, quantity, cat } = req.body;
        const isExist = await Product.findById(id)
        if(!isExist){
            return res.status(404).json({message:"not exist"})
        }
        if (!name || !cat) {
            return res.status(400).json({
                message: "please enter a name and choose category"
            });
        }

        if (name.length < 3) {
            return res.status(400).json({
                message: "please enter a valid name"
            });
        }
        if (cat){
            const category = await Categories.findById(cat)
            if(!category){
                return res.status(404).json({message:"category not found"});
            }
        }
        if (price) {
            if(price<=0){
                return res.status(400).json({
                message: "price must be valid positive number"
            });

            }
        }
        if(quantity){
            if(quantity<=0){
                return res.status(400).json({message:"quantity must be valid positive number"})
            }
        }    
        const product = await Product.findByIdAndUpdate(
            id,
            { name: name || isExist.name, description: description || isExist.description, price: price || isExist.price, quantity: quantity || isExist.quantity, cat: cat || isExist.cat },
            {
                new: true,
                runValidators: true,
                timestamps: true,
            }
        )
        if(!product){
            return res.status(400).json({message:"message something went wrong"});
        }
        return res.status(200).json({message:"product updated succesfully",product});

       

    }catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "internal server error"
        });
    }
};