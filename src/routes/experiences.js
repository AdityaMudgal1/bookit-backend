import express from "express";
import Experience from "../models/Experience.js";

const router = express.Router();

// GET /experiences
router.get("/", async (req, res) => {
  try {
    const exps = await Experience.find().sort({ createdAt: -1 });
    res.json(exps);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch experiences" });
  }
});

// GET /experiences/:id
router.get("/:id", async (req, res) => {
  try {
    const exp = await Experience.findById(req.params.id);
    if (!exp) return res.status(404).json({ error: "Not found" });
    res.json(exp);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch experience" });
  }
});

export default router;
