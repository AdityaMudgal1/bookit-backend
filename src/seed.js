import { connectDB } from "./db.js";
import Experience from "./models/Experience.js";
import dotenv from "dotenv";
dotenv.config();

const run = async () => {
  await connectDB();
  await Experience.deleteMany();
  await Experience.insertMany([
    {
      title: "Mountain Trekking – Himalayan Escape",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=80",
      description: "A thrilling 3-day trek with sunrise views and camps under the stars.",
      highlights: ["Guided trek", "All meals", "Camping equipment included"],
      price: 3499,
      slots: ["2025-11-01", "2025-11-05", "2025-11-10"]
    },
    {
      title: "Desert Safari – Dunes & Sunset",
      image: "https://images.unsplash.com/photo-1501686633-e7b4f5a8b8b0?auto=format&fit=crop&w=1400&q=80",
      description: "Sunset dunes, camel rides and cultural performances.",
      highlights: ["Camel ride", "Bonfire dinner", "Live folk show"],
      price: 2199,
      slots: ["2025-11-03", "2025-11-07", "2025-11-12"]
    },
    {
      title: "City Food Walk – Flavors of Old Town",
      image: "https://images.unsplash.com/photo-1527515637467-17d0aa1f1a7b?auto=format&fit=crop&w=1400&q=80",
      description: "Taste local street-food and learn culinary stories of the city.",
      highlights: ["Local guide", "Food tastings", "Small groups"],
      price: 999,
      slots: ["2025-11-02", "2025-11-08", "2025-11-15"]
    }
  ]);
  console.log("✅ Seed done");
  process.exit(0);
};

run().catch(e => { console.error(e); process.exit(1); });
