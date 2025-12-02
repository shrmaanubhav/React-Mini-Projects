import express from "express";
import cors from "cors";
import { Connect } from "./db.js";
import { FeedBack } from "./Feedback.js";

const app = express();

app.use(cors());
app.use(express.json());

Connect();

app.post("/write", async (req, res) => {
  const { user, feedback } = req.body;
  if (!user || !feedback) {
    return res.status(400).json({ message: "Missing user or feedback" });
  }

  try {
    const fb = await new FeedBack({ user, content: feedback }).save();
    console.log("Feedback Created:", fb);
    res.status(200).json({ message: "Feedback Created" });
  } catch (error) {
    console.error("Write error:", error);
    res.status(500).json({ message: "Error saving feedback" });
  }
});

app.post("/find", async (req, res) => {
  const { user } = req.body;
  if (!user) {
    return res.status(400).json({ message: "Missing user" });
  }

  try {
    const fb = await FeedBack.findOne({ user });
    if (!fb) {
      return res.status(404).json({ message: "Not Found" });
    }

    res.status(200).json({ feedback: fb.content });
  } catch (error) {
    console.error("Find error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

app.post("/update", async (req, res) => {
  const { user, feedback } = req.body;
  if (!user || !feedback) {
    return res.status(400).json({ message: "Missing user or feedback" });
  }

  try {
    const updated = await FeedBack.findOneAndUpdate(
      { user },
      { content: feedback },
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ message: "No feedback found to update" });
    }

    res.status(200).json({ message: "Feedback updated" });
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

app.post("/delete", async (req, res) => {
  const { user } = req.body;
  if (!user) {
    return res.status(400).json({ message: "Missing user" });
  }

  try {
    const result = await FeedBack.findOneAndDelete({ user });
    if (!result) {
      return res.status(404).json({ message: "No feedback found to delete" });
    }

    res.status(200).json({ message: "Feedback deleted" });
  } catch (error) {
    console.error("Delete error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

const User = require("../models/User");
const jwt = require("jsonwebtoken");

exports.signup = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const userExist = await User.findOne({ email });
    if (userExist) return res.status(400).json({ msg: "User already exists" });

    const newUser = new User({ name, email, password });
    await newUser.save();

    res.status(201).json({ msg: "User created successfully" });
  } catch (err) {
    res.status(500).send("Server error");
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    if (password !== user.password) {
      return res.status(400).json({ msg: "Invalid Password" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.json({ token });
  } catch (err) {
    res.status(500).send("Server error");
  }
};

app.listen(3000, () => {
  console.log("App is running on http://localhost:3000");
});
