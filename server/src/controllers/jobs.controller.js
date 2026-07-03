import { Job } from "../models/Job.js";
import { HttpError } from "../utils/httpError.js";
import { jobSchema } from "../validators/job.validators.js";

export const listJobs = async (req, res, next) => {
  try {
    const filter = req.query.search ? { $text: { $search: req.query.search } } : {};
    const jobs = await Job.find(filter).sort({ createdAt: -1 }).limit(100);
    res.json({ jobs });
  } catch (error) {
    next(error);
  }
};

export const createJob = async (req, res, next) => {
  try {
    const data = jobSchema.parse(req.body);
    const job = await Job.create({ ...data, postedBy: req.user._id });
    res.status(201).json({ job });
  } catch (error) {
    next(error);
  }
};

export const updateJob = async (req, res, next) => {
  try {
    const data = jobSchema.partial().parse(req.body);
    const job = await Job.findById(req.params.id);

    if (!job) {
      throw new HttpError(404, "Job opportunity not found");
    }

    const ownsJob = job.postedBy.toString() === req.user._id.toString();
    if (!ownsJob && req.user.role !== "admin") {
      throw new HttpError(403, "You can update only your own job posts");
    }

    Object.assign(job, data);
    await job.save();
    res.json({ job });
  } catch (error) {
    next(error);
  }
};

export const deleteJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      throw new HttpError(404, "Job opportunity not found");
    }

    const ownsJob = job.postedBy.toString() === req.user._id.toString();
    if (!ownsJob && req.user.role !== "admin") {
      throw new HttpError(403, "You can delete only your own job posts");
    }

    await job.deleteOne();
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
