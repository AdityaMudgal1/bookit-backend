import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  experienceId: { type: mongoose.Schema.Types.ObjectId, ref: "Experience", required: true },
  slot: { type: String, required: true },
  promo: { type: String },
  amountPaid: Number,
}, { timestamps: true });

export default mongoose.model("Booking", BookingSchema);
