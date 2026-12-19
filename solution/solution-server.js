const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Bug 1 fix: Emit Access-Control-Allow-Origin: http://localhost:3000
app.use(cors({ origin: "http://localhost:3000" }));

// Bug 2 fix: Parse incoming JSON bodies into req.body before routes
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
      error:
        "Both title and category are required. Check req.body and Content-Type header.",
    });
  }

  const newActivity = {
    id:
      activities.length > 0 ? Math.max(...activities.map((a) => a.id)) + 1 : 1,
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
