import mongoose from "mongoose";

const assignmentStateSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    lastAssignedAdvocateId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    }
  },
  {
    timestamps: true
  }
);

const AssignmentState = mongoose.model("AssignmentState", assignmentStateSchema);

export default AssignmentState;
