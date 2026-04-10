import AssignmentState from "../models/AssignmentState.js";
import User from "../models/User.js";

export const assignAdvocateRoundRobin = async (category) => {
  const advocates = await User.find({
    role: "advocate",
    availability: true,
    categories: category
  }).sort({ name: 1, _id: 1 });

  if (!advocates.length) {
    return null;
  }

  const assignmentState = await AssignmentState.findOne({ category });
  let nextAdvocate = advocates[0];

  if (assignmentState?.lastAssignedAdvocateId) {
    const currentIndex = advocates.findIndex((advocate) =>
      advocate._id.equals(assignmentState.lastAssignedAdvocateId)
    );

    if (currentIndex !== -1) {
      nextAdvocate = advocates[(currentIndex + 1) % advocates.length];
    }
  }

  await AssignmentState.findOneAndUpdate(
    { category },
    { lastAssignedAdvocateId: nextAdvocate._id },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  nextAdvocate.lastAssignedAt = new Date();
  await nextAdvocate.save();

  return nextAdvocate;
};

export const syncAssignmentPointer = async (category, advocateId) => {
  await AssignmentState.findOneAndUpdate(
    { category },
    { lastAssignedAdvocateId: advocateId },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
};
