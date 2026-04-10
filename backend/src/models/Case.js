import mongoose from "mongoose";

const caseSchema = new mongoose.Schema(
  {
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    advocateId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
      index: true
    },
    category: {
      type: String,
      required: true,
      trim: true,
      index: true
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 5000
    },
    status: {
      type: String,
      enum: ["new", "assigned", "in_progress", "closed"],
      default: "new",
      index: true
    }
  },
  {
    timestamps: true
  }
);

caseSchema.index({ createdAt: -1 });

const LegalCase = mongoose.model("Case", caseSchema);

export default LegalCase;
