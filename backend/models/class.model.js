// models/Class.js
import mongoose from "mongoose";

const sectionSchema = new mongoose.Schema({
  name: String,
  classTeacherId: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher" }
});

const classSchema = new mongoose.Schema(
  {
    schoolId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "School",
      required: true
    },
    name: { type: String, required: true },
    sections: [sectionSchema]
  },
  { timestamps: true }
);

export default mongoose.model("Class", classSchema);
