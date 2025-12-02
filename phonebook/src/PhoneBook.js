import mongoose from "mongoose";

const phoneBookSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
});

export const PhoneBook = mongoose.model("PhoneBook", phoneBookSchema);
