import mongoose from "mongoose";

export const Connect = async () => {
  try {
    console.log("Attempting to connect to MongoDB...");
    await mongoose.connect(`mongodb://localhost:27017/phone`, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Connected to DB");
  } catch (error) {
    console.error("Not Connected to DB", error.message, error.stack);
  }
};
