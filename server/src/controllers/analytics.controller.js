import { AlumniProfile } from "../models/AlumniProfile.js";
import { Event } from "../models/Event.js";
import { Job } from "../models/Job.js";

const groupBy = (field) =>
  AlumniProfile.aggregate([
    { $match: { [field]: { $nin: [null, ""] } } },
    { $group: { _id: `$${field}`, count: { $sum: 1 } } },
    { $sort: { count: -1, _id: 1 } },
    { $limit: 8 }
  ]);

export const getDashboardAnalytics = async (_req, res, next) => {
  try {
    const [alumniCount, jobCount, eventCount, byBatch, byCompany, byLocation] = await Promise.all([
      AlumniProfile.countDocuments(),
      Job.countDocuments({ status: "open" }),
      Event.countDocuments({ eventDate: { $gte: new Date() } }),
      groupBy("batch"),
      groupBy("employment.company"),
      groupBy("city")
    ]);

    res.json({
      totals: {
        alumni: alumniCount,
        jobs: jobCount,
        events: eventCount
      },
      byBatch,
      byCompany,
      byLocation
    });
  } catch (error) {
    next(error);
  }
};
