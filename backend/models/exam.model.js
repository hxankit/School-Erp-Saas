// models/Exam.js
import mongoose from "mongoose";

const examSchema = new mongoose.Schema(
  {
    schoolId: { type: mongoose.Schema.Types.ObjectId, ref: "School" },
    name: String,
    startDate: Date,
    endDate: Date,
    classes: [{ type: mongoose.Schema.Types.ObjectId, ref: "Class" }]
  },
  { timestamps: true }
);

export default mongoose.model("Exam", examSchema);
