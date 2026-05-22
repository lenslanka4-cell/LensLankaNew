import express from "express";
import { verifyAdmin } from "../Middleware/authMiddleware.js";
import {registerUser,loginUser,getUsers,getById,updateUser,deleteUser} from "../Controllers/userController.js";

const router = express.Router();

// Auth
router.post("/auth/register",registerUser);
router.post("/auth/login",loginUser);

// Users
router.get("/users",getUsers);
router.get("/users/:id",getById);
router.put("/users/:id",updateUser);
router.delete("/users/:id",deleteUser);

// Admin-only routes
router.get("/users", verifyAdmin, getUsers);         // only admins can list all users
router.delete("/users/:id", verifyAdmin, deleteUser); // only admins can delete users


export default router;