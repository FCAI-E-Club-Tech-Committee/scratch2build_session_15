import express from "express";
import cors from "cors";

const app = express();
const PORT = 8000;

// DEMO STEP 2: Configured cors() middleware emits Access-Control-Allow-Origin: http://localhost:3000
app.use(
  cors({
    origin: "http://127.0.0.1:5500",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"],
  }),
);

app.use(express.json());

const announcements = [
  { id: 1, title: "Milestone 2 Integration Freeze on Tuesday", tag: "Ops" },
  {
    id: 2,
    title: "Export Postman Collection to docs/postman_collection.json",
    tag: "API",
  },
];

app.get("/api/announcements", (req, res) => {
  res.status(200).json(announcements);
});

app.post("/api/announcements", (req, res) => {
  const { title, tag } = req.body || {};
  if (!title) {
    return res.status(400).json({ error: "Field 'title' is required." });
  }
  const newItem = { id: Date.now(), title, tag: tag || "General" };
  announcements.unshift(newItem);
  return res.status(201).json(newItem);
});

app.listen(PORT, () => {
  console.log(`[Demo API] Running on http://localhost:${PORT}`);
});
