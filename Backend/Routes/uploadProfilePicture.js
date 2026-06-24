// Backend/Routes/uploadProfilePicture.js
// POST /api/users/:id/profile-picture

import express from "express";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import User from "../Models/userModel.js";
import authenticateToken from "../Middleware/authMiddleware.js"; // adjust to your exact middleware filename

const router = express.Router();

// ── Cloudinary config ─────────────────────────────────────────
// These come from your .env file (already loaded by dotenv in app.js)
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// ── Multer → Cloudinary storage ───────────────────────────────
const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => ({
    folder: "lankalens/profiles",
    public_id: `vendor_${req.params.id}`,  // overwrites old photo on re-upload
    overwrite: true,
    transformation: [
      { width: 400, height: 400, crop: "fill", gravity: "face" },
      { quality: "auto", fetch_format: "auto" },
    ],
  }),
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (_req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "image/webp"];
    allowed.includes(file.mimetype)
      ? cb(null, true)
      : cb(new Error("Only JPG, PNG, or WEBP files are allowed."));
  },
});

// ── POST /api/users/:id/profile-picture ───────────────────────
router.post(
  "/:id/profile-picture",
  authenticateToken,
  upload.single("profilePicture"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded." });
      }

      const profilePictureUrl = req.file.path; // Cloudinary secure URL

      const updated = await User.findByIdAndUpdate(
        req.params.id,
        { profilePictureUrl },
        { new: true, select: "-password" }
      );

      if (!updated) {
        return res.status(404).json({ message: "User not found." });
      }

      res.json({ profilePictureUrl });
    } catch (err) {
      console.error("Profile picture upload error:", err);
      res.status(500).json({ message: err.message || "Upload failed." });
    }
  }
);

export default router;