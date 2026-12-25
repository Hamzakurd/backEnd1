import express from "express";
import { createCategory, deleteCategory, getAllCategories, getCategoryById, getCategoryByName, updateCategory} from "../config/controller/categories.Controller.js";

const router = express.Router()
router.post('/category', createCategory)
router.get('/all-categories', getAllCategories )
router.get('/category/:id', getCategoryById)
router.post('/category/name' , getCategoryByName)
router.put('/category/:id', updateCategory)
router.delete('/category/:id',deleteCategory)
export default router