import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  firstName:          { type: String, required: true },
  lastName:           { type: String },
  email:              { type: String, required: true, unique: true },
  password:           { type: String, required: true },
  role:               { type: String, enum: ['user', 'vendor'], default: 'user' },
  vendorType:         { type: String },
  phone:              { type: String },
  weddingDate:        { type: Date },
  bio:                { type: String },
  profilePictureUrl:  { type: String },
  plan:               { type: String, enum: ['essential', 'professional', 'elite'], default: 'essential' },
  favourites: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],

  // ✅ Vendor-specific fields
  studioName:         { type: String },
  yearsOfExperience:  { type: Number },
  specialties:        { type: [String], default: [] },
  location:           { type: String },
  priceFrom:          { type: Number },
  rating:             { type: Number, default: 0 },
  reviewCount:        { type: Number, default: 0 },
  availableDates:     { type: [Date], default: [] },
  isPublished:        { type: Boolean, default: false },
}, { timestamps: true });

const User = mongoose.model("User", userSchema);
export default User;