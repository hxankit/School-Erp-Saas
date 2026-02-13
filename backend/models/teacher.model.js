// models/Teacher.js
import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema(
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
    employeeCode: String,
    qualification: String,
    joiningDate: Date,
    assignedClasses: [
      {
        classId: { type: mongoose.Schema.Types.ObjectId, ref: "Class" },
        sectionId: { type: mongoose.Schema.Types.ObjectId, ref: "Section" },
        subjectId: { type: mongoose.Schema.Types.ObjectId, ref: "Subject" }
      }
    ]
  },
  { timestamps: true }
);

export default mongoose.model("Teacher", teacherSchema);
