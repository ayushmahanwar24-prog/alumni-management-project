import { AlumniProfile } from "../models/AlumniProfile.js";
import { HttpError } from "../utils/httpError.js";
import { alumniProfileSchema } from "../validators/alumni.validators.js";

const buildQuery = (query) => {
  const filter = {};

  if (query.search) {
    filter.$text = { $search: query.search };
  }

  if (query.batch) {
    filter.batch = Number(query.batch);
  }

  if (query.department) {
    filter.department = query.department;
  }

  if (query.city) {
    filter.city = query.city;
  }

  return filter;
};

export const listAlumni = async (req, res, next) => {
  try {
    const alumni = await AlumniProfile.find(buildQuery(req.query)).sort({ createdAt: -1 }).limit(100);
    res.json({ alumni });
  } catch (error) {
    next(error);
  }
};

export const createAlumni = async (req, res, next) => {
  try {
    const data = alumniProfileSchema.parse(req.body);
    const alumni = await AlumniProfile.create({ ...data, user: req.user._id });
    res.status(201).json({ alumni });
  } catch (error) {
    next(error);
  }
};

export const updateAlumni = async (req, res, next) => {
  try {
    const data = alumniProfileSchema.partial().parse(req.body);
    const alumni = await AlumniProfile.findById(req.params.id);

    if (!alumni) {
      throw new HttpError(404, "Alumni profile not found");
    }

    const ownsProfile = alumni.user.toString() === req.user._id.toString();
    if (!ownsProfile && req.user.role !== "admin") {
      throw new HttpError(403, "You can update only your own profile");
    }

    Object.assign(alumni, data);
    await alumni.save();
    res.json({ alumni });
  } catch (error) {
    next(error);
  }
};

export const deleteAlumni = async (req, res, next) => {
  try {
    const alumni = await AlumniProfile.findById(req.params.id);

    if (!alumni) {
      throw new HttpError(404, "Alumni profile not found");
    }

    if (req.user.role !== "admin") {
      throw new HttpError(403, "Only admins can delete alumni records");
    }

    await alumni.deleteOne();
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
