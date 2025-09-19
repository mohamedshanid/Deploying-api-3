import express from "express";
import fs from "fs";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

const filePath = "./data/events.json";

// ✅ GET all events
app.get("/api/events", (req, res) => {
  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) return res.status(500).json({ error: "File read error" });
    res.json(JSON.parse(data || "[]"));
  });
});

// ✅ POST new event
app.post("/api/events", (req, res) => {
  const { title, description, date, location, maxAttendees } = req.body;
  if (!title || !date || !location || !maxAttendees) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const newEvent = {
    eventId: "EVT-" + Date.now(),
    title,
    description,
    date,
    location,
    maxAttendees,
    currentAttendees: 0,
    status: "upcoming"
  };

  fs.readFile(filePath, "utf8", (err, data) => {
    let events = [];
    if (!err && data) events = JSON.parse(data);
    events.push(newEvent);

    fs.writeFile(filePath, JSON.stringify(events, null, 2), (err) => {
      if (err) return res.status(500).json({ error: "File write error" });
      res.status(201).json(newEvent);
    });
  });
});

// ✅ Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
