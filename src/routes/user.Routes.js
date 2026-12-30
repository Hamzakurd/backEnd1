import express from "express";
import { deleteUser, getAllUsers, getUserById,updateUser } from "../controller/user.Controller.js";


const router = express.Router()

router.get('/users', getAllUsers )
router.get('/users/:id', getUserById)
router.delete('/users/:id',deleteUser)
router.put('/users/:id', updateUser)
export default router;