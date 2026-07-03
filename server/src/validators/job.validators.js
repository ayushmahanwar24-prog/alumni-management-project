import { z } from "zod";

export const jobSchema = z.object({
  title: z.string().trim().min(5).max(150),
  description: z.string().min(20).max(3000),
  company: z.string().trim().min(2),
  location: z.string().min(2),
  jobType: z.enum(["Full-time", "Part-time", "Contract", "Internship"]),
  salary: z
    .object({
      min: z.number().positive().optional(),
      max: z.number().positive().optional(),
      currency: z.string().default("USD")
    })
    .optional(),
  requiredSkills: z.array(z.string()).optional(),
  qualifications: z
    .object({
      minExperience: z.number().nonnegative().optional(),
      preferredDegree: z.string().optional()
    })
    .optional(),
  deadline: z.coerce.date().optional(),
  status: z.enum(["open", "closed"]).default("open"),
  applicationLink: z.string().url().optional(),
  contactEmail: z.string().email().optional()
});
