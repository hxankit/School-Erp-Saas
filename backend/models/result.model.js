// models/Result.js
import mongoose from "mongoose";

const resultSchema = new mongoose.Schema(
  {
    examId: { type: mongoose.Schema.Types.ObjectId, ref: "Exam" },
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
    classId: { type: mongoose.Schema.Types.ObjectId, ref: "Class" },
    sectionId: mongoose.Schema.Types.ObjectId,

    subjects: [
      {
        subjectId: { type: mongoose.Schema.Types.ObjectId, ref: "Subject" },
        marks: Number,
        grade: String
      }
    ],

    total: Number,
    percentage: Number
  },
  { timestamps: true }
);

resultSchema.index({ examId: 1, studentId: 1 });

export default mongoose.model("Result", resultSchema);
