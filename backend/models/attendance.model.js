// models/Attendance.js
import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema(
  {
    schoolId: { type: mongoose.Schema.Types.ObjectId, ref: "School" },
    classId: { type: mongoose.Schema.Types.ObjectId, ref: "Class" },
    sectionId: { type: mongoose.Schema.Types.ObjectId },
    date: { type: Date, required: true },

    records: [
      {
        studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
        status: {
          type: String,
          enum: ["present", "absent", "late"],
          default: "present"
        },
        markedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher" }
      }
    ]
  },
  { timestamps: true }
);

attendanceSchema.index({ classId: 1, sectionId: 1, date: 1 });

export default mongoose.model("Attendance", attendanceSchema);
