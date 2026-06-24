import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  user:        { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  vendor:      { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  vendorName:  { type: String, required: true },
  vendorType:  { type: String }, // e.g. "Photography", "Videography"
  packageName: { type: String }, // e.g. "Editorial Gold Package"
  vendorImage: { type: String }, // URL
  date:        { type: Date },
  startTime:   { type: String }, // e.g. "08:00 AM"
  endTime:     { type: String }, // e.g. "08:00 PM"
  location:    { type: String },
  status: {
    type: String,
    enum: ["pending", "confirmed", "cancelled", "completed"],
    default: "pending",
  },
  notes: { type: String },
}, { timestamps: true });

const Booking = mongoose.model("Booking", bookingSchema);
export default Booking;