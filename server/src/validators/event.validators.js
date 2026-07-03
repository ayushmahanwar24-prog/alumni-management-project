import { z } from "zod";

export const eventSchema = z.object({
  title: z.string().trim().min(5).max(150),
  description: z.string().min(10).max(2000),
  eventDate: z.coerce.date().min(new Date()),
  location: z.string().min(2),
  registrationLink: z.string().url().optional(),
  eventType: z.enum(["Webinar", "Meetup", "Conference", "Workshop", "Networking"]).default("Meetup"),
  capacity: z.number().positive().optional(),
  thumbnail: z.string().url().optional()
});
