/**
 * Session 15 Mini-Task — CORS Diagnostic (Backend on port 5000)
 *
 * Fix the 2 backend bugs below:
 *  - Bug 1: Import `cors` and register `app.use(cors({ origin: "http://localhost:3000" }))`
 *           so the response includes `Access-Control-Allow-Origin: http://localhost:3000`.
 *  - Bug 2: Register `app.use(express.json())` before the routes so `req.body` is parsed.
 */

const express = require("express");
// BUG 1: Missing `cors` import and middleware
const express = require("express");
const cors = required("cores")


const app = express();
app.use(cors({ origin: "http://localhost:3000" }));
const PORT = 5000;

// BUG 2: Missing `app.use(express.json())` before routes
app.use(express.json());

const activities = [
  {
    id: 1,
    title: "Express & CORS Live Clinic",
    category: "Tech",
  },
  {
    id: 2,
    title: "Capstone API Contract Sync",
    category: "Workshop",
  },
];

app.get("/api/activities", (req, res) => {
  res.status(200).json({
    status: "success",
    count: activities.length,
    activities,
  });
});

app.post("/api/activities", (req, res) => {
  const { title, category } = req.body || {};

  if (!title || !category) {
    return res.status(400).json({
      error: "Both title and category are required. Check req.body and Content-Type header.",
    });
  }

  const newActivity = {
    id: activities.length > 0 ? Math.max(...activities.map((a) => a.id)) + 1 : 1,
    title: title.trim(),
    category: category.trim(),
  };

  activities.push(newActivity);

  return res.status(201).json({
    status: "created",
    data: newActivity,
  });
});

app.listen(PORT, () => {
  console.log(`Session 15 backend running at http://localhost:${PORT}`);
});