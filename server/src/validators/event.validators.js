import { z } from "zod";

export const eventSchema = z.object({
  title: z.string().trim().min(2).max(160),
  description: z.string().trim().min(10).max(2000),
  eventDate: z.coerce.date(),
  mode: z.enum(["online", "offline", "hybrid"]).default("online"),
  venue: z.string().trim().max(160).optional().or(z.literal(""))
});
