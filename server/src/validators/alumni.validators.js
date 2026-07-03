import { z } from "zod";

const optionalText = (max = 120) => z.string().trim().max(max).optional().or(z.literal(""));

export const alumniProfileSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(120),
  phone: optionalText(30),
  city: optionalText(80),
  batch: z.coerce.number().int().min(1950).max(2100),
  department: z.string().trim().min(2).max(120),
  degree: optionalText(120),
  gpa: z.coerce.number().min(0).max(10).optional().or(z.literal("")),
  skills: z.array(z.string().trim().max(50)).optional(),
  cvUrl: optionalText(500),
  summary: optionalText(1000),
  employment: z
    .object({
      company: optionalText(120),
      role: optionalText(120),
      location: optionalText(120),
      status: z.enum(["employed", "seeking", "studying", "entrepreneur", "other"]).default("seeking")
    })
    .optional()
});
