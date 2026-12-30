import express from "express";
import { createProducts, getAllProducts, getProductById,deleteProduct, updateProduct} from "../controller/products.Controller.js";


const router = express.Router()
router.post('/products', createProducts)
router.get('/products', getAllProducts )
router.get('/products/:id', getProductById)
router.delete('/products/:id',deleteProduct)
router.put('/products/:id', updateProduct)
export default router;