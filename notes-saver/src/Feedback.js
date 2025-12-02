import mongoose from "mongoose";

const FeedbackSchema = new mongoose.Schema(
  {
    user: {
      type: String,
      unique: true,
    },
    content: {
      type: String,
    },
  },
  { timestamps: true }
);

export const FeedBack = mongoose.model("FeedBack", FeedbackSchema);
