// models/School.js
import mongoose from "mongoose";

const schoolSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    address: String,
    phone: String,
    email: String,
    academicYear: {
      start: Date,
      end: Date
    }
  },
  { timestamps: true }
);

export default mongoose.model("School", schoolSchema);
