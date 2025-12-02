import express from "express";
import cors from "cors";
import { Connect } from "./db.js";
import { PhoneBook } from "./PhoneBook.js";

const app = express();
app.use(cors());
app.use(express.json());
Connect();

app.post("/add", async (req, res) => {
  console.log("Request body:", req.body);

  const { name, phone } = req.body;
  if (!name || !phone)
    return res.status(400).json({ message: "Missing name or phone" });

  try {
    const entry = await new PhoneBook({ name: name, phone: phone }).save();
    console.log("Saved entry:", entry);
    res.status(200).json({ message: "Phone number added", entry });
  } catch (error) {
    console.error("Add error:", error);
    res.status(500).json({
      message: "Server error",
      detail: error.message,
      stack: error.stack,
    });
  }
});

app.post("/search", async (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ message: "Missing name" });

  try {
    const entries = await PhoneBook.find({ name });
    if (entries.length === 0)
      return res.status(404).json({ message: "No entries found" });

    res.status(200).json({ results: entries });
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

app.post("/update", async (req, res) => {
  const { id, phone } = req.body;
  if (!id || !phone)
    return res.status(400).json({ message: "Missing id or phone" });

  try {
    const updated = await PhoneBook.findByIdAndUpdate(
      id,
      { phone },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Entry not found" });

    res.status(200).json({ message: "Phone updated", updated });
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

app.post("/delete", async (req, res) => {
  const { id } = req.body;
  if (!id) return res.status(400).json({ message: "Missing id" });

  try {
    const deleted = await PhoneBook.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Entry not found" });

    res.status(200).json({ message: "Entry deleted" });
  } catch (error) {
    console.error("Delete error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
