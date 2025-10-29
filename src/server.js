import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// ✅ MongoDB connection
mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/bookit")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

// ✅ Schema & Models
const ExperienceSchema = new mongoose.Schema({
  title: String,
  description: String,
  image: String,
  price: Number,
  slots: [String],
});
const BookingSchema = new mongoose.Schema({
  name: String,
  email: String,
  experienceId: String,
  date: String,
  slot: String,
  promoCode: String,
});
const Experience = mongoose.model("Experience", ExperienceSchema);
const Booking = mongoose.model("Booking", BookingSchema);

// ✅ Seed sample data
app.get("/seed", async (_, res) => {
  await Experience.deleteMany();
  await Experience.insertMany([
    {
      title: "Tropical Paradise",
      description: "Relax in the Maldives with all-inclusive luxury stays.",
      image: "/beach.jpg",
      price: 299,
      slots: ["2025-11-02 10:00", "2025-11-03 14:00"],
    },
    {
      title: "Mountain Escape",
      description: "Breathe the fresh air of the Himalayas with guided treks.",
      image: "/mountain.jpg",
      price: 199,
      slots: ["2025-11-05 09:00", "2025-11-06 11:00"],
    },
    {
      title: "City Lights",
      description: "Explore the nightlife and landmarks of Tokyo and Dubai.",
      image: "/city.jpg",
      price: 249,
      slots: ["2025-11-07 19:00", "2025-11-08 20:00"],
    },
  ]);
  res.send("✅ Seeded experiences");
});

// ✅ APIs
app.get("/experiences", async (_, res) => {
  res.json(await Experience.find());
});

app.get("/experiences/:id", async (req, res) => {
  const exp = await Experience.findById(req.params.id);
  res.json(exp);
});

app.post("/bookings", async (req, res) => {
  const { name, email, experienceId, date, slot, promoCode } = req.body;
  if (!name || !email || !experienceId || !date || !slot)
    return res.status(400).json({ message: "Missing fields" });

  await Booking.create({ name, email, experienceId, date, slot, promoCode });
  res.json({ message: "✅ Booking successful" });
});

app.post("/promo/validate", (req, res) => {
  const { code } = req.body;
  const promos = { SAVE10: 0.9, FLAT100: -100 };
  if (promos[code]) res.json({ valid: true, discount: promos[code] });
  else res.json({ valid: false });
});

app.listen(5000, () => console.log("🚀 Backend running on port 5000"));
