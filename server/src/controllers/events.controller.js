import { Event } from "../models/Event.js";
import { HttpError } from "../utils/httpError.js";
import { eventSchema } from "../validators/event.validators.js";

export const listEvents = async (_req, res, next) => {
  try {
    const events = await Event.find().sort({ eventDate: 1 }).limit(100);
    res.json({ events });
  } catch (error) {
    next(error);
  }
};

export const createEvent = async (req, res, next) => {
  try {
    const data = eventSchema.parse(req.body);
    const event = await Event.create({ ...data, postedBy: req.user._id });
    res.status(201).json({ event });
  } catch (error) {
    next(error);
  }
};

export const updateEvent = async (req, res, next) => {
  try {
    const data = eventSchema.partial().parse(req.body);
    const event = await Event.findById(req.params.id);

    if (!event) {
      throw new HttpError(404, "Event not found");
    }

    Object.assign(event, data);
    await event.save();
    res.json({ event });
  } catch (error) {
    next(error);
  }
};

export const deleteEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      throw new HttpError(404, "Event not found");
    }

    await event.deleteOne();
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
