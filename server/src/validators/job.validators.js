import { z } from "zod";

export const jobSchema = z.object({
  title: z.string().trim().min(2).max(140),
  companyName: z.string().trim().min(2).max(140),
  location: z.string().trim().min(2).max(120),
  type: z.enum(["full-time", "internship", "contract", "remote"]).default("full-time"),
  skillsRequired: z.array(z.string().trim().max(50)).optional(),
  description: z.string().trim().min(10).max(2000),
  applicationUrl: z.string().trim().max(500).optional().or(z.literal("")),
  status: z.enum(["open", "closed"]).default("open")
});
