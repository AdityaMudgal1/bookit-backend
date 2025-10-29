import express from "express";
import Booking from "../models/Booking.js";
import Experience from "../models/Experience.js";

const router = express.Router();

// POST /promo/validate
router.post("/promo/validate", (req, res) => {
  const { code } = req.body;
  if (!code) return res.json({ valid: false });
  const map = {
    SAVE10: { type: "percent", value: 10 },
    FLAT100: { type: "flat", value: 100 }
  };
  const result = map[code.toUpperCase()] || null;
  if (!result) return res.json({ valid: false });
  return res.json({ valid: true, promo: result });
});

// POST /bookings
router.post("/bookings", async (req, res) => {
  try {
    const { name, email, experienceId, slot, promo } = req.body;
    if (!name || !email || !experienceId || !slot) {
      return res.status(400).json({ success: false, msg: "Missing required fields" });
    }

    const exp = await Experience.findById(experienceId);
    if (!exp) return res.status(404).json({ success: false, msg: "Experience not found" });

    // prevent double booking: same experience + slot already booked
    const exists = await Booking.findOne({ experienceId, slot });
    if (exists) return res.status(409).json({ success: false, msg: "Slot already booked" });

    // compute price
    let amount = exp.price;
    if (promo) {
      const code = promo.toUpperCase();
      if (code === "SAVE10") {
        const discount = Math.round((amount * 10) / 100);
        amount -= discount;
      } else if (code === "FLAT100") {
        amount = Math.max(0, amount - 100);
      }
    }

    const booking = await Booking.create({ name, email, experienceId, slot, promo, amountPaid: amount });
    return res.json({ success: true, bookingId: booking._id, amountPaid: amount });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, msg: "Booking failed" });
  }
});

export default router;
