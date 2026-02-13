// models/Fee.js
import mongoose from "mongoose";

const feeSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
    schoolId: { type: mongoose.Schema.Types.ObjectId, ref: "School" },

    feeStructure: [
      {
        type: String,
        amount: Number
      }
    ],

    payments: [
      {
        amount: Number,
        date: Date,
        mode: String,
        transactionId: String
      }
    ],

    pendingAmount: { type: Number, default: 0 }
  },
  { timestamps: true }
);

feeSchema.index({ studentId: 1 });

export default mongoose.model("Fee", feeSchema);
