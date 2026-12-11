import fs from "fs";
import path from "path";
import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

const dbPath = path.resolve("db.json");
const initialData = JSON.parse(fs.readFileSync(dbPath, "utf-8"));

export const db = {
  users: [...(initialData.users || [])],
  events: [...(initialData.events || [])],
  tickets: [...(initialData.tickets || [])],
};

app.get("/", (req, res) => {
  res.send("Event Ticketing API is running");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});