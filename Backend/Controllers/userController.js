import User from "../Models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// ─── REGISTER ───────────────────────────────────────────────
export const registerUser = async (req, res) => {
  try {
    const { firstName, lastName, email, password, role, vendorType } = req.body;

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email already in use' });

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      firstName,
      lastName,
      email,
      password: hashed,
      role,
      vendorType: role === 'vendor' ? vendorType : undefined,
    });

    res.status(201).json({ message: 'Account created', userId: user._id });
  } catch (err) {
    console.error("Register error:", err.message);
    res.status(500).json({ message: err.message });
  }
};

// ─── LOGIN ──────────────────────────────────────────────────
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "Email and password required" });

  try {
    const user = await User.findOne({ email });
    if (!user)
      return res.status(401).json({ message: "Invalid email or password" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid email or password" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    console.error("Login error:", err.message);
    return res.status(500).json({ message: "Server error" });
  }
};

// ─── GET ALL USERS (admin only) ─────────────────────────────
export const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    return res.status(200).json({ users });
  } catch (err) {
    return res.status(500).json({ message: "Server error" });
  }
};

// ─── GET BY ID ──────────────────────────────────────────────
export const getById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.status(200).json({ user });
  } catch (err) {
    return res.status(500).json({ message: "Server error" });
  }
};

// ─── UPDATE USER ────────────────────────────────────────────
export const updateUser = async (req, res) => {
  try {
    const {
      // Common fields
      firstName, lastName, email, password, phone, weddingDate, bio,
      profilePictureUrl,

      // ✅ Vendor-specific fields
      studioName, yearsOfExperience, specialties, location,
      priceFrom, vendorCategory, isPublished, availableDates,
    } = req.body;

    const updateData = {
      // Common fields — only set if provided
      ...(firstName     !== undefined && { firstName }),
      ...(lastName      !== undefined && { lastName }),
      ...(email         !== undefined && { email }),
      ...(phone         !== undefined && { phone }),
      ...(weddingDate   !== undefined && { weddingDate }),
      ...(bio           !== undefined && { bio }),
      ...(profilePictureUrl !== undefined && { profilePictureUrl }),

      // Vendor fields — only set if provided
      ...(studioName        !== undefined && { studioName }),
      ...(yearsOfExperience !== undefined && { yearsOfExperience }),
      ...(specialties       !== undefined && { specialties }),
      ...(location          !== undefined && { location }),
      ...(priceFrom         !== undefined && { priceFrom }),
      ...(vendorCategory    !== undefined && { vendorCategory }),
      ...(isPublished       !== undefined && { isPublished }),
      ...(availableDates    !== undefined && { availableDates }),
    };

    // Hash password only if a new one is provided
    if (password) {
      updateData.password = await bcrypt.hash(password, 12);
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) return res.status(404).json({ message: "User not found" });
    return res.status(200).json({ user });

  } catch (err) {
    console.error("Update error:", err.message);
    return res.status(500).json({ message: err.message });
  }
};

// ─── DELETE USER ────────────────────────────────────────────
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    return res.status(500).json({ message: "Server error" });
  }
};