import LegalCase from "../models/Case.js";
import User from "../models/User.js";

export const getDashboardSummary = async (user) => {
  const caseMatch = {};

  if (user.role === "client") {
    caseMatch.clientId = user.id;
  }

  if (user.role === "advocate") {
    caseMatch.advocateId = user.id;
  }

  const [statusBreakdown, recentCases] = await Promise.all([
    LegalCase.aggregate([
      { $match: caseMatch },
      { $group: { _id: "$status", count: { $sum: 1 } } }
    ]),
    LegalCase.find(caseMatch)
      .populate("clientId", "name email")
      .populate("advocateId", "name email")
      .sort({ createdAt: -1 })
      .limit(5)
      .lean()
  ]);

  const summary = {
    totalCases: 0,
    new: 0,
    assigned: 0,
    in_progress: 0,
    closed: 0
  };

  statusBreakdown.forEach((item) => {
    summary[item._id] = item.count;
    summary.totalCases += item.count;
  });

  return {
    summary,
    recentCases
  };
};

export const getAdminAnalytics = async () => {
  const [statusBreakdown, advocateCounts, categoryBreakdown, recentLeads] = await Promise.all([
    LegalCase.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
    User.aggregate([
      { $match: { role: "advocate" } },
      {
        $group: {
          _id: "$availability",
          count: { $sum: 1 }
        }
      }
    ]),
    LegalCase.aggregate([
      {
        $group: {
          _id: "$category",
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1, _id: 1 } }
    ]),
    LegalCase.find()
      .populate("clientId", "name email")
      .populate("advocateId", "name email")
      .sort({ createdAt: -1 })
      .limit(8)
      .lean()
  ]);

  const caseCounts = {
    total: 0,
    new: 0,
    assigned: 0,
    in_progress: 0,
    closed: 0
  };

  statusBreakdown.forEach((item) => {
    caseCounts[item._id] = item.count;
    caseCounts.total += item.count;
  });

  const advocateStats = {
    total: 0,
    available: 0,
    unavailable: 0
  };

  advocateCounts.forEach((item) => {
    advocateStats.total += item.count;
    if (item._id) {
      advocateStats.available = item.count;
    } else {
      advocateStats.unavailable = item.count;
    }
  });

  return {
    caseCounts,
    advocateStats,
    categoryBreakdown,
    recentLeads
  };
};
