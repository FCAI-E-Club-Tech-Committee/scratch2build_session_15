import express from "express";
import cors from "cors";

const app = express();
const PORT = 8000;

app.use(cors({ origin: "http://127.0.0.1:5501" }));

// DEMO: Comment this line out to show req.body is undefined on POST requests.
// Re-enable it to demonstrate 400 Bad Request vs 201 Created validation.
app.use(express.json());

let activities = [
  { id: 1, title: "CORS Debugging Drill", status: "Active" },
  { id: 2, title: "Postman Collection Verification", status: "Pending" },
];

app.get("/api/activities", (req, res) => {
  res.status(200).json(activities);
});

app.post("/api/activities", (req, res) => {
  const { title } = req.body || {};

  if (!title || typeof title !== "string" || !title.trim()) {
    return res.status(400).json({
      error:
        "Validation failed: 'title' is required. (Is express.json() enabled and Content-Type set?)",
    });
  }

  const newActivity = { id: Date.now(), title: title.trim(), status: "Active" };
  activities.push(newActivity);
  return res.status(201).json(newActivity);
});

app.delete("/api/activities/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = activities.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Activity not found." });
  }

  const [removed] = activities.splice(index, 1);
  return res.status(200).json({ deleted: removed });
});

app.listen(PORT, () => {
  console.log(
    `[Demo 02: Payload Validation] Running on http://localhost:${PORT}`,
  );
});
