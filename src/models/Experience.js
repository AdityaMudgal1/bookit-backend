import mongoose from "mongoose";

const ExperienceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String },
  image: String,
  description: String,
  highlights: [String],
  price: { type: Number, required: true },
  slots: [{ type: String }], // ISO date strings
}, { timestamps: true });

export default mongoose.model("Experience", ExperienceSchema);
