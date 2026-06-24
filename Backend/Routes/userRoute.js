import express from "express";
import { verifyAdmin } from "../Middleware/authMiddleware.js";
import { registerUser, loginUser, getUsers, getById, updateUser, deleteUser } from "../Controllers/userController.js";
import User from "../Models/userModel.js";

const router = express.Router();

// Auth
router.post("/auth/register", registerUser);
router.post("/auth/login", loginUser);

// Users — supports ?role=vendor filter for public vendor listing
router.get("/users", async (req, res) => {
  try {
    const filter = {};
    if (req.query.role) filter.role = req.query.role;
    const users = await User.find(filter).select("-password");
    return res.status(200).json({ users });
  } catch (err) {
    return res.status(500).json({ message: "Server error" });
  }
});

router.get("/users/:id", getById);
router.put("/users/:id", updateUser);
router.delete("/users/:id", verifyAdmin, deleteUser);

// PATCH /api/users/:id/plan — update vendor subscription plan
router.patch("/users/:id/plan", async (req, res) => {
  const { plan } = req.body;
  const validPlans = ["essential", "professional", "elite"];
  if (!validPlans.includes(plan)) {
    return res.status(400).json({ message: "Invalid plan." });
  }
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { plan },
      { new: true }
    ).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.status(200).json({ user });
  } catch (err) {
    return res.status(500).json({ message: "Server error" });
  }
});

export default router;