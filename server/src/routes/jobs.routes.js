import { Router } from "express";
import { createJob, deleteJob, listJobs, updateJob } from "../controllers/jobs.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { requireRole } from "../middleware/roles.js";

const router = Router();

router.use(requireAuth);
router.get("/", listJobs);
router.post("/", requireRole("admin", "company"), createJob);
router.patch("/:id", requireRole("admin", "company"), updateJob);
router.delete("/:id", requireRole("admin", "company"), deleteJob);

export default router;
