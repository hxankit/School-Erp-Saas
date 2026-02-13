// models/Subject.js
import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema(
  {
    schoolId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "School",
      required: true
    },
    name: { type: String, required: true },
    code: String
  },
  { timestamps: true }
);

export default mongoose.model("Subject", subjectSchema);
