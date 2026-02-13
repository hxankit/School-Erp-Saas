// models/Student.js
import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    schoolId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "School",
      required: true
    },
    admissionNo: { type: String, unique: true },
    classId: { type: mongoose.Schema.Types.ObjectId, ref: "Class" },
    sectionId: { type: mongoose.Schema.Types.ObjectId, ref: "Section" },
    dob: Date,
    gender: String,
    parents: [
      {
        parentId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        relation: String
      }
    ],
    admissionDate: Date,
    status: {
      type: String,
      enum: ["active", "left"],
      default: "active"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Student", studentSchema);
