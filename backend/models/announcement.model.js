// models/Announcement.js
import mongoose from "mongoose";

const announcementSchema = new mongoose.Schema(
  {
    schoolId: { type: mongoose.Schema.Types.ObjectId, ref: "School" },
    title: String,
    message: String,
    target: {
      classes: [{ type: mongoose.Schema.Types.ObjectId, ref: "Class" }],
      sections: [mongoose.Schema.Types.ObjectId]
    },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
  },
  { timestamps: true }
);

export default mongoose.model("Announcement", announcementSchema);
