import { z } from "zod";

export const alumniProfileSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  batch: z.number().int().min(1980).max(new Date().getFullYear() + 5),
  department: z.enum(["Computer Science", "Engineering", "Business", "Arts", "Science", "Commerce"]),
  email: z.string().email(),
  phone: z.string().optional().nullable(),
  city: z.string().optional().nullable(),
  employment: z
    .object({
      company: z.string().optional().nullable(),
      designation: z.string().optional().nullable(),
      joinDate: z.coerce.date().optional().nullable()
    })
    .optional(),
  linkedinProfile: z.string().url().optional().nullable(),
  cvLink: z.string().url().optional().nullable(),
  bio: z.string().max(500).optional().nullable()
});
